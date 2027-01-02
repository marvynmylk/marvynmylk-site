"""Writes tools/counter/schema.sql from lightup/data.js, so each county's goal matches the game (one player per 1,000 who stayed home, at least 25)."""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); d = json.loads(open(H+'/../../lightup/data.js').read().split('window.LU=')[1].rstrip().rstrip(';'))['c']
assert len(d) == 67
UP = "UPDATE counts SET players=players+{p}, mails=mails+{m}, full_at=CASE WHEN full_at IS NULL AND players+{p}>=need THEN strftime('%Y-%m-%d %H:%M:%f','now') ELSE full_at END WHERE county=NEW.county;"
open(H+'/schema.sql', 'w').write("""-- Built by tools/counter/schema.py. No names, no email addresses, no internet addresses.
CREATE TABLE IF NOT EXISTS counts(county TEXT PRIMARY KEY, need INTEGER NOT NULL, players INTEGER NOT NULL DEFAULT 0, mails INTEGER NOT NULL DEFAULT 0, full_at TEXT) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, county TEXT NOT NULL, friend TEXT, mailed INTEGER NOT NULL DEFAULT 0, played INTEGER NOT NULL DEFAULT 0, at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS friends ON players(friend, played, county);
CREATE TABLE IF NOT EXISTS days(day TEXT PRIMARY KEY, salt TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS hits(day TEXT, who TEXT, n INTEGER NOT NULL, PRIMARY KEY(day, who));
CREATE TRIGGER IF NOT EXISTS joined AFTER INSERT ON players BEGIN """+UP.format(p='NEW.played', m='NEW.mailed')+""" END;
CREATE TRIGGER IF NOT EXISTS did_more AFTER UPDATE ON players BEGIN """+UP.format(p='(NEW.played-OLD.played)', m='(NEW.mailed-OLD.mailed)')+""" END;
INSERT OR IGNORE INTO counts(county,need) VALUES
"""+',\n'.join(f"('{n}',{max(25, math.ceil(c['home']/1000))})" for n, c in d.items())+';\n')

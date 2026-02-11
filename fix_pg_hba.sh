#!/bin/bash
cat > /var/lib/postgresql/data/pg_hba.conf << 'HBA'
# TYPE  DATABASE        USER            ADDRESS                 METHOD
local   all             all                                     trust
host    all             all             127.0.0.1/32            trust
host    all             all             ::1/128                 trust
host    all             all             0.0.0.0/0               trust
HBA
echo "pg_hba.conf updated"

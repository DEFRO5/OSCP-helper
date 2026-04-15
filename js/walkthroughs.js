/* ═══════════════════════════════════════════════════════════════
   OSCP Helper — Lab Walkthrough Database (Port-Searchable)
   Built from Notion PG Practice / HTB / THM lab exports
   ═══════════════════════════════════════════════════════════════ */

const LAB_WALKTHROUGHS = [
    // ──── LINUX — PG Practice ────
    { name: 'Algernon', type: 'windows', platform: 'PG Practice', ports: [21, 80, 135, 139, 445, 9998], services: ['FTP', 'HTTP', 'SMB', 'SmarterMail'], tags: ['smb', 'smartermail', 'rce'], techniques: ['SmarterMail RCE', 'FTP enum'] },
    { name: 'Astronaut', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['grav-cms', 'rce', 'suid'], techniques: ['Grav CMS exploit', 'SUID abuse'] },
    { name: 'Apex', type: 'linux', platform: 'PG Practice', ports: [22, 80, 443, 3306], services: ['SSH', 'HTTP', 'HTTPS', 'MySQL'], tags: ['openemr', 'sqli', 'mysql'], techniques: ['OpenEMR SQLi', 'MySQL credentials'] },
    { name: 'AuthBy', type: 'windows', platform: 'PG Practice', ports: [21, 242, 3145, 3389], services: ['FTP', 'HTTP', 'RDP'], tags: ['ftp', 'hash-crack', 'rdp'], techniques: ['FTP cred files', 'Hash cracking', 'RDP'] },
    { name: 'Billyboss', type: 'windows', platform: 'PG Practice', ports: [21, 80, 8081, 135, 139, 445, 5040], services: ['FTP', 'HTTP', 'SMB', 'Nexus'], tags: ['nexus', 'seimpersonate'], techniques: ['Sonatype Nexus RCE', 'SeImpersonatePrivilege'] },
    { name: 'Bratarina', type: 'linux', platform: 'PG Practice', ports: [22, 25, 80, 445], services: ['SSH', 'SMTP', 'HTTP', 'SMB'], tags: ['smtp', 'opensmtpd', 'rce'], techniques: ['OpenSMTPD RCE', 'SMTP exploit'] },
    { name: 'BullyBox', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['boxbilling', 'rce'], techniques: ['BoxBilling RCE'] },
    { name: 'ClamAV', type: 'linux', platform: 'PG Practice', ports: [22, 25, 80, 139, 199, 445, 60000], services: ['SSH', 'SMTP', 'HTTP', 'SMB'], tags: ['clamav', 'smtp', 'sendmail'], techniques: ['ClamAV milter exploit', 'Sendmail'] },
    { name: 'Clue', type: 'linux', platform: 'PG Practice', ports: [22, 80, 139, 445, 3000, 8080], services: ['SSH', 'HTTP', 'SMB', 'Cassandra'], tags: ['cassandra', 'grafana', 'smb'], techniques: ['Grafana LFI', 'Cassandra DB exploit'] },
    { name: 'Cockpit', type: 'linux', platform: 'PG Practice', ports: [22, 80, 9090], services: ['SSH', 'HTTP', 'Cockpit'], tags: ['cockpit', 'sqli', 'tar-wildcard'], techniques: ['SQLi', 'Tar wildcard injection'] },
    { name: 'Compromise', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 5985], services: ['HTTP', 'SMB', 'WinRM'], tags: ['smb', 'winrm', 'privesc'], techniques: ['SMB share creds', 'WinRM access'] },
    { name: 'Craft', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445], services: ['HTTP', 'SMB'], tags: ['odt-macro', 'smb', 'seimpersonate'], techniques: ['ODT Macro exploit', 'SMB upload', 'SeImpersonatePrivilege'] },
    { name: 'DnsAdmins', type: 'windows', platform: 'PG Practice', ports: [53, 135, 139, 445, 3389, 5985], services: ['DNS', 'SMB', 'RDP', 'WinRM'], tags: ['dnsadmins', 'dll-injection', 'ad'], techniques: ['DnsAdmins group DLL injection'] },
    { name: 'Exfiltrated', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['subrion-cms', 'rce', 'cron'], techniques: ['Subrion CMS file upload', 'Cron job exploit'] },
    { name: 'Extplorer', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['extplorer', 'file-upload', 'webshell'], techniques: ['eXtplorer file manager', 'PHP webshell upload'] },
    { name: 'Fantastic', type: 'linux', platform: 'PG Practice', ports: [22, 3000], services: ['SSH', 'Grafana'], tags: ['grafana', 'ssh-key', 'suid'], techniques: ['Grafana exploit', 'SSH key reuse'] },
    { name: 'Fired', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['wordpress', 'plugin-rce'], techniques: ['WordPress plugin exploit'] },
    { name: 'Hawat', type: 'linux', platform: 'PG Practice', ports: [22, 80, 8080, 17445], services: ['SSH', 'HTTP'], tags: ['issuetracker', 'sqli', 'lfi'], techniques: ['SQL Injection', 'LFI'] },
    { name: 'Helpdesk', type: 'windows', platform: 'PG Practice', ports: [135, 139, 445, 3389, 8080], services: ['SMB', 'RDP', 'HTTP'], tags: ['manageengine', 'rce'], techniques: ['ManageEngine ServiceDesk exploit'] },
    { name: 'Hepet', type: 'linux', platform: 'PG Practice', ports: [22, 80, 143, 993], services: ['SSH', 'HTTP', 'IMAP'], tags: ['imap', 'roundcube', 'lfi'], techniques: ['Roundcube webmail', 'IMAP password reuse'] },
    { name: 'Hetemit', type: 'linux', platform: 'PG Practice', ports: [22, 80, 139, 445, 18000, 50000], services: ['SSH', 'HTTP', 'SMB'], tags: ['api', 'systemctl-suid', 'python'], techniques: ['API command injection', 'systemctl SUID'] },
    { name: 'hokkaido', type: 'linux', platform: 'PG Practice', ports: [22, 80, 139, 445, 8080], services: ['SSH', 'HTTP', 'SMB'], tags: ['smb', 'gobuster', 'python-library'], techniques: ['SMB creds', 'Python library hijacking'] },
    { name: 'Hunit', type: 'linux', platform: 'PG Practice', ports: [22, 8080, 12445, 18030, 43022], services: ['SSH', 'HTTP', 'Git'], tags: ['git', 'api', 'ssh-key'], techniques: ['Git repo creds', 'API exploitation', 'SSH key reuse'] },
    { name: 'Hutch', type: 'windows', platform: 'PG Practice', ports: [53, 80, 88, 135, 139, 389, 445, 636, 3268, 5985, 9389], services: ['DNS', 'HTTP', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ldap', 'ad', 'webdav', 'winrm'], techniques: ['LDAP password in description', 'WebDAV upload', 'WinRM'] },
    { name: 'Jacko', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 5040, 8082], services: ['HTTP', 'SMB', 'H2 Database'], tags: ['h2-database', 'rce', 'seimpersonate'], techniques: ['H2 Database console RCE', 'SeImpersonatePrivilege'] },
    { name: 'Kevin', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 3389, 3573], services: ['HTTP', 'SMB', 'RDP'], tags: ['hp-power-manager', 'bof'], techniques: ['HP Power Manager buffer overflow'] },
    { name: 'LaVita', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['laravel', 'rce', 'cron'], techniques: ['Laravel RCE', 'Cron exploitation'] },
    { name: 'Levram', type: 'linux', platform: 'PG Practice', ports: [22, 8000], services: ['SSH', 'HTTP'], tags: ['gogs', 'git', 'cron'], techniques: ['Gogs git RCE', 'Cron job abuse'] },
    { name: 'Marketing', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['lfi', 'ssh-key'], techniques: ['LFI', 'SSH key extraction'] },
    { name: 'Meathead', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 1433, 5985], services: ['HTTP', 'SMB', 'MSSQL', 'WinRM'], tags: ['mssql', 'xp-cmdshell', 'winrm'], techniques: ['MSSQL xp_cmdshell', 'WinRM lateral movement'] },
    { name: 'Medjed', type: 'windows', platform: 'PG Practice', ports: [135, 139, 445, 3306, 8000, 30021, 33033, 44330, 45332, 45443], services: ['SMB', 'MySQL', 'HTTP', 'FTP'], tags: ['barracuda', 'mysql', 'seimpersonate'], techniques: ['BarracudaDrive exploit', 'MySQL access'] },
    { name: 'Metallus', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 5985, 8080], services: ['HTTP', 'SMB', 'WinRM'], tags: ['manageengine', 'rce', 'winrm'], techniques: ['ManageEngine RCE'] },
    { name: 'Mzeeav', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['av-evasion', 'file-upload', 'suid'], techniques: ['AV evasion upload', 'SUID exploitation'] },
    { name: 'Nagoya', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['cmsms', 'sqli', 'suid'], techniques: ['CMS Made Simple SQLi', 'SUID binary exploit'] },
    { name: 'Nickel', type: 'windows', platform: 'PG Practice', ports: [21, 22, 80, 135, 139, 445, 3389, 8089, 33333], services: ['FTP', 'SSH', 'HTTP', 'SMB', 'RDP'], tags: ['api', 'ssrf', 'pdf-creds', 'ftp'], techniques: ['Internal API SSRF', 'PDF credential extraction'] },
    { name: 'Nukem', type: 'linux', platform: 'PG Practice', ports: [22, 80, 3306, 5000, 13000], services: ['SSH', 'HTTP', 'MySQL'], tags: ['wordpress', 'file-upload', 'dos2unix'], techniques: ['WordPress plugin upload', 'dos2unix exploit'] },
    { name: 'Payday', type: 'linux', platform: 'PG Practice', ports: [22, 80, 139, 445], services: ['SSH', 'HTTP', 'SMB'], tags: ['cmsms', 'rce', 'sudo'], techniques: ['CS-Cart exploit', 'Sudo abuse'] },
    { name: 'PC', type: 'linux', platform: 'PG Practice', ports: [22, 8000, 50051], services: ['SSH', 'HTTP', 'gRPC'], tags: ['grpc', 'sqli', 'pyload'], techniques: ['gRPC exploitation', 'SQLi', 'pyLoad RCE'] },
    { name: 'Pebbels', type: 'linux', platform: 'PG Practice', ports: [21, 22, 80, 3305, 8080], services: ['FTP', 'SSH', 'HTTP', 'MySQL'], tags: ['zoneminder', 'mysql', 'ftp'], techniques: ['ZoneMinder exploit', 'MySQL creds in FTP'] },
    { name: 'Pelican', type: 'linux', platform: 'PG Practice', ports: [22, 80, 443, 631, 2181, 8080, 8443], services: ['SSH', 'HTTP', 'HTTPS', 'Zookeeper', 'Exhibitor'], tags: ['exhibitor', 'zookeeper', 'gcore'], techniques: ['Exhibitor RCE', 'gcore password extraction'] },
    { name: 'Peppo', type: 'linux', platform: 'PG Practice', ports: [22, 113, 5432, 8080, 10000], services: ['SSH', 'Ident', 'PostgreSQL', 'HTTP'], tags: ['ident', 'elefant-cms', 'postgresql', 'docker'], techniques: ['Ident enum', 'Elefant CMS', 'Docker breakout'] },
    { name: 'Postfish', type: 'linux', platform: 'PG Practice', ports: [22, 25, 80, 110, 143, 993, 995], services: ['SSH', 'SMTP', 'HTTP', 'POP3', 'IMAP'], tags: ['smtp', 'pop3', 'imap', 'phishing'], techniques: ['SMTP user enum', 'POP3 mail reading', 'Credential harvesting'] },
    { name: 'Pwned1', type: 'linux', platform: 'PG Practice', ports: [21, 22, 80], services: ['FTP', 'SSH', 'HTTP'], tags: ['ftp', 'ssh-key', 'docker'], techniques: ['FTP file discovery', 'SSH key reuse'] },
    { name: 'Quackerjack', type: 'linux', platform: 'PG Practice', ports: [22, 80, 8081], services: ['SSH', 'HTTP', 'RConfig'], tags: ['rconfig', 'rce', 'cron'], techniques: ['rConfig 3.x RCE', 'Cron job abuse'] },
    { name: 'Readys', type: 'linux', platform: 'PG Practice', ports: [22, 80, 6379], services: ['SSH', 'HTTP', 'Redis'], tags: ['redis', 'wordpress', 'lfi'], techniques: ['Redis SSH key write', 'WordPress LFI plugin'] },
    { name: 'Roquefort', type: 'linux', platform: 'PG Practice', ports: [22, 3000], services: ['SSH', 'Gitea'], tags: ['gitea', 'git-hook', 'suid'], techniques: ['Gitea git hook RCE', 'SUID exploit'] },
    { name: 'Scrutiny', type: 'linux', platform: 'PG Practice', ports: [22, 80, 8080], services: ['SSH', 'HTTP', 'Teamcity'], tags: ['teamcity', 'rce', 'sudo'], techniques: ['TeamCity exploit', 'Sudo abuse'] },
    { name: 'Shenzi', type: 'windows', platform: 'PG Practice', ports: [21, 80, 135, 139, 443, 445, 3306], services: ['FTP', 'HTTP', 'HTTPS', 'SMB', 'MySQL'], tags: ['smb', 'mysql', 'wordpress', 'seimpersonate'], techniques: ['SMB cred spray', 'WordPress admin', 'SeImpersonatePrivilege'] },
    { name: 'Sirol', type: 'linux', platform: 'PG Practice', ports: [22, 80, 3306], services: ['SSH', 'HTTP', 'MySQL'], tags: ['nodb', 'mysql', 'suid'], techniques: ['NoDB Node.js exploit', 'MySQL access'] },
    { name: 'Slort', type: 'windows', platform: 'PG Practice', ports: [21, 80, 135, 139, 445, 3306, 4443, 5040, 7680, 8080], services: ['FTP', 'HTTP', 'SMB', 'MySQL', 'HTTPS'], tags: ['lfi', 'rce', 'seimpersonate', 'scheduled-task'], techniques: ['PHP LFI to RCE', 'Scheduled task abuse'] },
    { name: 'Snookums', type: 'linux', platform: 'PG Practice', ports: [21, 22, 80, 111, 139, 445, 3306], services: ['FTP', 'SSH', 'HTTP', 'NFS', 'SMB', 'MySQL'], tags: ['rfi', 'mysql', 'sudo'], techniques: ['Remote File Inclusion', 'MySQL cred reuse'] },
    { name: 'Sorcerer', type: 'linux', platform: 'PG Practice', ports: [22, 80, 111, 2049, 7742], services: ['SSH', 'HTTP', 'NFS'], tags: ['nfs', 'suid', 'startup-script'], techniques: ['NFS mount', 'SUID exploitation'] },
    { name: 'Spidersociety', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['ssrf', 'redis', 'ssh-key'], techniques: ['SSRF to internal Redis', 'SSH key write via Redis'] },
    { name: 'SPX', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['spx', 'file-upload', 'cron'], techniques: ['SPX mail upload', 'Cron abuse'] },
    { name: 'Squid', type: 'linux', platform: 'PG Practice', ports: [22, 3128, 8080], services: ['SSH', 'Squid Proxy', 'HTTP'], tags: ['squid-proxy', 'phpmyadmin', 'internal'], techniques: ['Squid proxy pivoting', 'Internal phpMyAdmin'] },
    { name: 'Sybaris', type: 'linux', platform: 'PG Practice', ports: [21, 22, 80, 6379], services: ['FTP', 'SSH', 'HTTP', 'Redis'], tags: ['redis', 'ftp', 'module-load'], techniques: ['Redis module load RCE', 'FTP for file staging'] },
    { name: 'UT99', type: 'linux', platform: 'PG Practice', ports: [22, 80, 7778, 7779], services: ['SSH', 'HTTP', 'UT99 Game'], tags: ['unreal-tournament', 'game-exploit'], techniques: ['Unreal Tournament exploit'] },
    { name: 'Vault', type: 'linux', platform: 'PG Practice', ports: [22, 53, 80, 443], services: ['SSH', 'DNS', 'HTTP', 'HTTPS'], tags: ['dns', 'vhost', 'file-upload'], techniques: ['DNS zone transfer', 'Virtual host discovery'] },
    { name: 'vmdak', type: 'linux', platform: 'PG Practice', ports: [22, 80, 8000], services: ['SSH', 'HTTP'], tags: ['laravel', 'deserialization', 'rce'], techniques: ['Laravel debug RCE', 'PHP deserialization'] },
    { name: 'Walla', type: 'linux', platform: 'PG Practice', ports: [22, 23, 25, 53, 422, 8091], services: ['SSH', 'Telnet', 'SMTP', 'DNS', 'RWall'], tags: ['rweb', 'config', 'cron'], techniques: ['RWall web config', 'Cron job exploitation'] },
    { name: 'WallpaperHub', type: 'windows', platform: 'PG Practice', ports: [80, 135, 139, 445, 3389, 5985], services: ['HTTP', 'SMB', 'RDP', 'WinRM'], tags: ['file-upload', 'webshell', 'winrm'], techniques: ['Arbitrary file upload', 'ASP webshell'] },
    { name: 'WebCal', type: 'linux', platform: 'PG Practice', ports: [22, 80, 25], services: ['SSH', 'HTTP', 'SMTP'], tags: ['webcal', 'sqli', 'lfi'], techniques: ['WebCalendar SQLi', 'LFI'] },
    { name: 'Wombo', type: 'linux', platform: 'PG Practice', ports: [22, 80, 6379, 8080, 27017], services: ['SSH', 'HTTP', 'Redis', 'MongoDB'], tags: ['redis', 'ssh-key', 'mongodb'], techniques: ['Redis SSH key write'] },
    { name: 'XposedAPI', type: 'linux', platform: 'PG Practice', ports: [22, 13337], services: ['SSH', 'API'], tags: ['api', 'command-injection', 'path-traverse'], techniques: ['API command injection'] },
    { name: 'ZenPhoto', type: 'linux', platform: 'PG Practice', ports: [22, 23, 80, 3306], services: ['SSH', 'Telnet', 'HTTP', 'MySQL'], tags: ['zenphoto', 'rce', 'mysql'], techniques: ['ZenPhoto RCE', 'MySQL cred reuse'] },
    { name: 'Zino', type: 'linux', platform: 'PG Practice', ports: [21, 22, 139, 445, 3306], services: ['FTP', 'SSH', 'SMB', 'MySQL'], tags: ['smb', 'booked-scheduler', 'cron'], techniques: ['SMB share creds', 'Booked Scheduler RCE', 'Cron wildcard'] },
    { name: 'Zipper', type: 'linux', platform: 'PG Practice', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['zip-upload', 'path-traverse', 'suid'], techniques: ['Zip file upload path traversal'] },

    // ──── THM (TryHackMe) ────
    { name: 'Skynet', type: 'linux', platform: 'THM', ports: [22, 80, 110, 139, 143, 445], services: ['SSH', 'HTTP', 'POP3', 'SMB', 'IMAP'], tags: ['smb', 'squirrelmail', 'tar-wildcard', 'cron'], techniques: ['SMB enum', 'SquirrelMail login', 'Tar wildcard cron exploit'] },
    { name: 'Kenobi', type: 'linux', platform: 'THM', ports: [21, 22, 80, 111, 139, 445, 2049], services: ['FTP', 'SSH', 'HTTP', 'NFS', 'SMB'], tags: ['smb', 'nfs', 'proftpd', 'suid'], techniques: ['ProFTPD SITE CPFR exploit', 'NFS mount', 'SUID binary abuse'] },
    { name: 'Game Zone', type: 'linux', platform: 'THM', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['sqli', 'ssh-tunnel', 'webmin'], techniques: ['SQL injection login bypass', 'SSH tunneling', 'Webmin exploit'] },
    { name: 'Mr robot', type: 'linux', platform: 'THM', ports: [22, 80, 443], services: ['SSH', 'HTTP', 'HTTPS'], tags: ['wordpress', 'php-reverse-shell', 'suid'], techniques: ['WordPress plugin upload', 'SUID nmap exploit'] },
    { name: 'Thompson', type: 'linux', platform: 'THM', ports: [22, 8009, 8080], services: ['SSH', 'AJP', 'Tomcat'], tags: ['tomcat', 'war-upload', 'cron'], techniques: ['Tomcat WAR upload', 'Cron job abuse'] },

    // ──── HTB (HackTheBox) ────
    { name: 'Nibbles', type: 'linux', platform: 'HTB', ports: [22, 80], services: ['SSH', 'HTTP'], tags: ['nibbleblog', 'file-upload', 'sudo'], techniques: ['Nibbleblog file upload', 'Sudo script abuse'] },
    { name: 'Jarvis', type: 'linux', platform: 'HTB', ports: [22, 80, 64999], services: ['SSH', 'HTTP'], tags: ['sqli', 'phpmyadmin', 'systemctl-suid'], techniques: ['SQLi', 'phpMyAdmin webshell', 'systemctl SUID'] },
    { name: 'Mantis', type: 'windows', platform: 'HTB', ports: [53, 88, 135, 139, 389, 445, 1337, 1433, 3268, 5722, 8080, 9389], services: ['DNS', 'Kerberos', 'SMB', 'LDAP', 'MSSQL', 'HTTP'], tags: ['mssql', 'ad', 'golden-ticket', 'kerberos'], techniques: ['MSSQL credential discovery', 'Kerberos Golden Ticket'] },

    // ──── AD Labs ────
    { name: 'AERO', type: 'ad', platform: 'PG Practice', ports: [53, 88, 135, 139, 389, 445, 636, 3268, 5985, 9389], services: ['DNS', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'kerberoasting', 'asreproast', 'bloodhound'], techniques: ['AS-REP Roasting', 'Kerberoasting', 'BloodHound path'] },
    { name: 'Berlin', type: 'ad', platform: 'PG Practice', ports: [21, 53, 88, 135, 139, 389, 445, 636, 3268, 3389, 5985], services: ['FTP', 'DNS', 'Kerberos', 'LDAP', 'SMB', 'RDP', 'WinRM'], tags: ['ad', 'ftp', 'smb-creds', 'lateral-movement'], techniques: ['FTP creds', 'SMB enum', 'Lateral movement'] },
    { name: 'Charlie', type: 'ad', platform: 'PG Practice', ports: [53, 80, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['DNS', 'HTTP', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'web-exploit', 'kerberoasting', 'dcsync'], techniques: ['Web app exploit', 'Kerberoasting', 'DCSync'] },
    { name: 'Crystal', type: 'ad', platform: 'PG Practice', ports: [53, 88, 135, 139, 389, 445, 593, 636, 3268, 5985], services: ['DNS', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'smb-shares', 'bloodhound', 'privesc'], techniques: ['SMB share enumeration', 'BloodHound', 'AD PrivEsc'] },
    { name: 'Frankfurt', type: 'ad', platform: 'PG Practice', ports: [21, 53, 80, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['FTP', 'DNS', 'HTTP', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'ftp', 'web', 'lateral-movement', 'dcsync'], techniques: ['FTP enumeration', 'Web app access', 'DCSync'] },
    { name: 'GUST', type: 'ad', platform: 'PG Practice', ports: [53, 80, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['DNS', 'HTTP', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'smb', 'kerberoasting'], techniques: ['SMB enum', 'Kerberoasting'] },
    { name: 'Hermes', type: 'ad', platform: 'PG Practice', ports: [53, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['DNS', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'asreproast', 'bloodhound', 'dcsync'], techniques: ['AS-REP Roasting', 'BloodHound', 'DCSync'] },
    { name: 'KIERO', type: 'ad', platform: 'PG Practice', ports: [53, 80, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['DNS', 'HTTP', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'web', 'smb', 'bloodhound'], techniques: ['Web exploitation', 'SMB share creds', 'BloodHound'] },
    { name: 'PASCHA', type: 'ad', platform: 'PG Practice', ports: [53, 88, 135, 139, 389, 445, 636, 3268, 5985], services: ['DNS', 'Kerberos', 'LDAP', 'SMB', 'WinRM'], tags: ['ad', 'smb-relay', 'pass-the-hash', 'secretsdump'], techniques: ['SMB relay', 'Pass-the-Hash', 'SecretsDump'] },
    { name: 'Internal', type: 'ad', platform: 'THM', ports: [22, 80, 8080], services: ['SSH', 'HTTP', 'Jenkins'], tags: ['ad', 'wordpress', 'jenkins', 'ssh-tunnel'], techniques: ['WordPress brute', 'SSH tunnel', 'Jenkins script console'] },
];

/**
 * Search walkthroughs by port number, service name, technique, or lab name
 * @param {string} query - Port number, service, or keyword
 * @returns {Array} Matching walkthroughs
 */
function searchWalkthroughs(query) {
    if (!query || query.trim() === '') return [];
    const q = query.trim().toLowerCase();
    const portNum = parseInt(q);

    return LAB_WALKTHROUGHS.filter(lab => {
        // Search by port number
        if (!isNaN(portNum) && lab.ports.includes(portNum)) return true;
        // Search by name
        if (lab.name.toLowerCase().includes(q)) return true;
        // Search by service
        if (lab.services.some(s => s.toLowerCase().includes(q))) return true;
        // Search by tag
        if (lab.tags.some(t => t.toLowerCase().includes(q))) return true;
        // Search by technique
        if (lab.techniques.some(t => t.toLowerCase().includes(q))) return true;
        // Search by type
        if (lab.type.toLowerCase() === q) return true;
        // Search by platform
        if (lab.platform.toLowerCase().includes(q)) return true;
        return false;
    }).sort((a, b) => {
        // Prioritize exact port matches
        if (!isNaN(portNum)) {
            const aHasPort = a.ports.includes(portNum);
            const bHasPort = b.ports.includes(portNum);
            if (aHasPort && !bHasPort) return -1;
            if (!aHasPort && bHasPort) return 1;
        }
        return a.name.localeCompare(b.name);
    });
}

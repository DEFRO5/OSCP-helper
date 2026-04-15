/* ═══════════════════════════════════════════════════════════════
   OSCP Helper — Methodology Checklists (Interactive, Persistent)
   ═══════════════════════════════════════════════════════════════ */

const METHODOLOGY_CHECKLISTS = {
    linux: {
        title: '🐧 Linux Standalone Methodology',
        icon: '🐧',
        sections: [
            {
                name: '🔍 Reconnaissance',
                items: [
                    'Run full TCP Nmap scan: nmap -Pn -sC -sV -p- {IP}',
                    'Run UDP top 200 scan: sudo nmap -sU --top-ports 200 {IP}',
                    'Run Rustscan for quick port discovery',
                    'Add hostname to /etc/hosts if found',
                    'Note down all open ports and services'
                ]
            },
            {
                name: '🌐 Web Enumeration (if 80/443/8080)',
                items: [
                    'Run whatweb / Wappalyzer to identify technology',
                    'Run Gobuster/Feroxbuster dir scan with extensions (php,txt,html,bak)',
                    'Run Nikto vulnerability scan',
                    'Check page source code for comments / hidden paths',
                    'Check /robots.txt and /sitemap.xml',
                    'Try default credentials on login pages',
                    'Check for SQL injection on login / search forms',
                    'Check for LFI/RFI (../../etc/passwd)',
                    'Check for file upload functionality',
                    'Fuzz subdomains/vhosts with wfuzz',
                    'Run SQLMap on suspicious parameters'
                ]
            },
            {
                name: '📂 Service Enumeration',
                items: [
                    'FTP (21): Check anonymous login, download all files',
                    'SSH (22): Try known creds, check for weak keys',
                    'SMTP (25): Enumerate users (VRFY/RCPT)',
                    'DNS (53): Try zone transfer (dig axfr)',
                    'SMB (139/445): Null session, guest shares, RID brute',
                    'SNMP (161): Walk with public community string',
                    'NFS (2049): showmount -e, mount shares',
                    'MSSQL (1433): Try default sa/empty, enable xp_cmdshell',
                    'MySQL (3306): Try root/empty, dump databases',
                    'Redis (6379): Connect with redis-cli, try SSH key write',
                    'Check NXC auto tool for credential spray across services'
                ]
            },
            {
                name: '💥 Initial Access',
                items: [
                    'Try all discovered credentials on all services',
                    'Search for known exploits: searchsploit [service version]',
                    'Exploit web application vulnerability',
                    'Upload web shell if file upload available',
                    'Exploit vulnerable service for reverse shell',
                    'Set up listener: nc -lvnp {LPORT}'
                ]
            },
            {
                name: '🐚 Shell Stabilization',
                items: [
                    'Spawn PTY: python3 -c \'import pty;pty.spawn("/bin/bash")\'',
                    'Ctrl+Z → stty raw -echo; fg → export TERM=xterm',
                    'Alternative: SHELL=/bin/bash script -q /dev/null',
                    'Check whoami, id, hostname'
                ]
            },
            {
                name: '⬆️ Privilege Escalation',
                items: [
                    'Run sudo -l (check GTFOBins for entries)',
                    'Find SUID binaries: find / -perm -u=s -type f 2>/dev/null',
                    'Check capabilities: getcap -r / 2>/dev/null',
                    'Check cron jobs: cat /etc/crontab, ls /etc/cron.*/',
                    'Run pspy to monitor background processes',
                    'Check writable directories and files',
                    'Check for wildcard injection in cron commands',
                    'Check PATH hijacking opportunities',
                    'Check kernel version for exploits: uname -a',
                    'Run LinPEAS / linux-exploit-suggester',
                    'Check internal services: ss -tulpn (hidden web apps)',
                    'Check environment variables for secrets',
                    'Check .bash_history for all users'
                ]
            },
            {
                name: '🔑 Credential Hunting',
                items: [
                    'grep -r password /var/www/ /opt/ /etc/ 2>/dev/null',
                    'Check config files: *.conf, *.config, *.ini, *.env, wp-config.php',
                    'Check .bash_history, .mysql_history',
                    'Look for SSH keys: find / -name id_rsa 2>/dev/null',
                    'Check database files (*.db, *.sqlite)',
                    'Check /tmp and /dev/shm for temp files',
                    'Check mail files: /var/mail/',
                    'Look for backup files: *.bak, *.old, *.save'
                ]
            },
            {
                name: '🏁 Capture Flags',
                items: [
                    'Find and read local.txt: find / -name local.txt 2>/dev/null',
                    'Find and read proof.txt: find / -name proof.txt 2>/dev/null',
                    'Screenshot: whoami && hostname && ifconfig && cat proof.txt'
                ]
            }
        ]
    },
    windows: {
        title: '🪟 Windows Standalone Methodology',
        icon: '🪟',
        sections: [
            {
                name: '🔍 Reconnaissance',
                items: [
                    'Run full TCP Nmap scan: nmap -Pn -sC -sV -p- {IP}',
                    'Run UDP top 200 scan: sudo nmap -sU --top-ports 200 {IP}',
                    'Run Rustscan for quick port discovery',
                    'Note down all open ports and services',
                    'Identify Windows version from Nmap/SMB output'
                ]
            },
            {
                name: '🌐 Web Enumeration (if 80/443/8080)',
                items: [
                    'Run whatweb / Wappalyzer to identify technology',
                    'Run Gobuster with extensions: asp,aspx,txt,html,php,bak,config',
                    'Run Nikto vulnerability scan',
                    'Check page source code for comments',
                    'Check for SQL injection, file upload, LFI',
                    'Check for known CMS exploits (WordPress, Drupal, etc.)',
                    'Check for IIS shortnames: java -jar IIS_shortname_scanner.jar'
                ]
            },
            {
                name: '📂 Service Enumeration',
                items: [
                    'FTP (21): Check anonymous login, download files',
                    'SMB (139/445): NXC null/guest enum, shares, RID brute, spider_plus',
                    'RPC (135): rpcclient null session, enum users/groups',
                    'MSSQL (1433): Try sa/empty, xp_cmdshell, NTLM capture',
                    'RDP (3389): Try known creds, nmap rdp-ntlm-info',
                    'WinRM (5985): Evil-WinRM with discovered creds',
                    'SNMP (161): Walk with public community string',
                    'Check NXC auto tool for credential spray'
                ]
            },
            {
                name: '💥 Initial Access',
                items: [
                    'Try all discovered credentials on all services',
                    'Search for known exploits: searchsploit [service version]',
                    'Exploit web application vulnerability',
                    'Upload webshell (aspx/asp) if file upload available',
                    'Use client-side attack (macro, HTA) if needed',
                    'Set up listener: rlwrap nc -lvnp {LPORT}'
                ]
            },
            {
                name: '⬆️ Privilege Escalation',
                items: [
                    'whoami /priv — Check SeImpersonatePrivilege (Potato attacks)',
                    'whoami /groups — Check for special groups',
                    'Run WinPEAS',
                    'Check installed programs: wmic product get name',
                    'Check scheduled tasks: schtasks /query /fo LIST /v',
                    'Check services: wmic service get name,pathname,startmode',
                    'Look for unquoted service paths',
                    'Check weak service permissions: accesschk.exe',
                    'Check AlwaysInstallElevated registry',
                    'Check for DLL hijacking opportunities',
                    'Enumerate internal ports: netstat -ano',
                    'Check Group Policy Preferences (GPP) for passwords',
                    'Run Seatbelt / SharpUp for automated checks'
                ]
            },
            {
                name: '🔑 Credential Hunting',
                items: [
                    'Check PowerShell history for all users',
                    'Check registry AutoLogon: Winlogon',
                    'cmdkey /list (saved credentials)',
                    'findstr /spin "password" *.*',
                    'Check C:\\, Program Files, xampp, inetpub for config files',
                    'Check hidden files: dir /a:h /s',
                    'Look for *.rdp, *.config, *.vnc, *.cred files',
                    'Run LaZagne for credential extraction',
                    'Check Sticky Notes: C:\\Users\\*\\AppData\\Local\\Packages\\Microsoft.MicrosoftStickyNotes*',
                    'Dump SAM hive if admin: reg.exe save hklm\\sam SAM',
                    'Run Mimikatz if admin access obtained',
                    'Check browser saved passwords'
                ]
            },
            {
                name: '🏁 Capture Flags',
                items: [
                    'Find and read local.txt: dir /s /b local.txt',
                    'Find and read proof.txt: dir /s /b proof.txt',
                    'Screenshot: whoami && hostname && ipconfig && type proof.txt'
                ]
            }
        ]
    },
    ad: {
        title: '🏢 Active Directory Methodology',
        icon: '🏢',
        sections: [
            {
                name: '🔍 Initial Reconnaissance',
                items: [
                    'Run Nmap on ALL machines (DC + clients)',
                    'Identify domain name from SMB/LDAP output',
                    'Add all hostnames to /etc/hosts',
                    'Run NXC SMB to identify OS/domain for all targets'
                ]
            },
            {
                name: '🔓 Unauthenticated Enumeration',
                items: [
                    'NXC SMB null session: nxc smb DC -u "" -p "" --shares',
                    'NXC SMB guest enum: nxc smb DC -u "guest" -p "" --shares --users',
                    'NXC RID brute: nxc smb DC -u "guest" -p "" --rid-brute',
                    'NXC Password Policy: nxc smb DC -u "" -p "" --pass-pol',
                    'NXC LDAP null: nxc ldap DC -u "" -p ""',
                    'Kerbrute user enumeration with SecLists xato wordlist',
                    'AS-REP Roasting (no auth): impacket-GetNPUsers domain/ -no-pass -usersfile users.txt',
                    'Try --downgrade flag in AS-REP Roasting',
                    'Check user descriptions for passwords: nxc ldap DC -M get-desc-users',
                    'Check for SMB signing disabled (relay potential)'
                ]
            },
            {
                name: '🔑 Credential Attacks',
                items: [
                    'Crack any AS-REP hashes: hashcat -m 18200',
                    'Password spray discovered users with common passwords',
                    'Try username as password for all users',
                    'SSH bruteforce if SSH is open',
                    'Try --local-auth on credential testing',
                    'Password and hash spray with EVERY new credential found'
                ]
            },
            {
                name: '✅ Authenticated Enumeration',
                items: [
                    'NXC SMB auth shares for ALL users',
                    'Kerberoasting: impacket-GetUserSPNs domain/user:pass -request',
                    'Crack TGS hashes: hashcat -m 13100',
                    'BloodHound collection: nxc ldap DC -u user -p pass --bloodhound -c All',
                    'Check admin count: nxc ldap DC --admin-count',
                    'Check LAPS: nxc ldap DC -M laps',
                    'Check trusted delegation: nxc ldap DC --trusted-for-delegation',
                    'Check DACL for abuse paths',
                    'Spider shares: nxc smb DC -M spider_plus',
                    'Check GPP passwords: nxc smb DC -M gpp_password',
                    'Try gpp-decrypt on discovered encrypted strings',
                    'Enumerate shares for EVERY user you get access to',
                    'Check ALL shares including IPC$, SYSVOL, NETLOGON, defaults and non-default',
                    'Every new user = recheck all their shares'
                ]
            },
            {
                name: '📁 File & Credential Hunting',
                items: [
                    'Enumerate cache — look around all dirs, poke around files',
                    'Check hidden files and documents, log files',
                    'Check all folders C:\\, Program Files, xampp, inetpub',
                    'Look for hidden files — recurse all directories that stand out',
                    'Use exiftool -a -u on all PDFs, images, DOCX files',
                    'Check PowerShell history for all users',
                    'Enum deeper — check all folders in C:\\, Program Files',
                    'Check for writable shares → steal hashes with Responder',
                    'Run Responder and try to access //kali_ip/test to catch NTLMv2 hash'
                ]
            },
            {
                name: '🔀 Lateral Movement',
                items: [
                    'Evil-WinRM with password/hash to new machines',
                    'PSExec / WMIExec / AtExec with creds',
                    'RDP if 3389 is open',
                    'Use RunAsCs when RunAs fails',
                    'Pass-the-Hash with NXC to spray across machines',
                    'Try every credential on every machine'
                ]
            },
            {
                name: '💀 Domain Escalation',
                items: [
                    'Run Mimikatz on compromised machines for more hashes',
                    'SecretsDump on DC if you have admin creds',
                    'Check BloodHound for shortest path to DA',
                    'DCSync attack if GenericAll/WriteDACL on domain',
                    'Check for GenericWrite, ForceChangePassword ACLs',
                    'Golden/Silver Ticket if krbtgt hash obtained',
                    'Add Domain Admin: net user defalt sayonara /add /domain && net group "Domain Admins" defalt /add /domain'
                ]
            },
            {
                name: '🏁 Capture Flags',
                items: [
                    'Get proof.txt from every machine (DC + clients)',
                    'Screenshot: whoami && hostname && ipconfig && type proof.txt',
                    'Verify all flags submitted'
                ]
            }
        ]
    }
};

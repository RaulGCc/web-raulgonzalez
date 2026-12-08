/**
 * Tecnologías agrupadas. `icon` es la ruta dentro de node_modules/devicon/icons
 * (sin .svg) o `custom:<nombre>` para los SVG de src/icons.
 */
/** `tone`: pinta el logo de un solo color (para logos oscuros sobre fondo negro). */
export interface Tech { name: string; icon: string; tone?: string }

export const techGroups: Tech[][] = [
  [
    { name: 'Java', icon: 'java/java-original' },
    { name: 'Kotlin', icon: 'kotlin/kotlin-original' },
    { name: 'C#', icon: 'csharp/csharp-plain', tone: '#b48ae8' },
    { name: 'C++', icon: 'cplusplus/cplusplus-plain', tone: '#6aa7e6' },
    { name: 'Python', icon: 'python/python-original' },
    { name: 'JavaScript', icon: 'javascript/javascript-original' },
    { name: 'PHP', icon: 'php/php-original' },
    { name: 'HTML', icon: 'html5/html5-original' },
    { name: 'CSS', icon: 'css3/css3-original' },
    { name: 'XML', icon: 'xml/xml-original', tone: '#e86bbf' },
    { name: 'SQL', icon: 'azuresqldatabase/azuresqldatabase-original' },
  ],
  [
    { name: 'VS Code', icon: 'vscode/vscode-original' },
    { name: 'Visual Studio', icon: 'visualstudio/visualstudio-plain', tone: '#a77bdb' },
    { name: 'IntelliJ IDEA', icon: 'intellij/intellij-plain', tone: '#fe4f7a' },
    { name: 'Android Studio', icon: 'androidstudio/androidstudio-original' },
    { name: 'Eclipse', icon: 'eclipse/eclipse-plain', tone: '#a58ed8' },
    { name: 'Anaconda', icon: 'anaconda/anaconda-original' },
    { name: 'FileZilla', icon: 'filezilla/filezilla-original' },
    { name: 'VirtualBox', icon: 'custom:virtualbox' },
    { name: 'Obsidian', icon: 'custom:obsidian' },
  ],
  [
    { name: 'MySQL', icon: 'mysql/mysql-original', tone: '#4ea3d6' },
    { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-original' },
    { name: 'DynamoDB', icon: 'dynamodb/dynamodb-original' },
    { name: 'AWS', icon: 'amazonwebservices/amazonwebservices-plain-wordmark' },
    { name: 'Docker', icon: 'docker/docker-original' },
    { name: 'Linux', icon: 'linux/linux-plain', tone: '#f4c430' },
    { name: 'Windows Server', icon: 'windows11/windows11-original' },
    { name: 'WordPress', icon: 'wordpress/wordpress-plain', tone: '#6ab0de' },
  ],
  [
    { name: 'Git', icon: 'git/git-original' },
    { name: 'GitHub', icon: 'github/github-original', tone: '#eef2ff' },
    { name: 'Claude', icon: 'custom:claude' },
    { name: 'Gemini', icon: 'custom:gemini' },
  ],
];

export const allTech = techGroups.flat();
export const techCount = allTech.length;

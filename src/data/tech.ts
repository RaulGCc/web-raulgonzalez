/**
 * Tecnologías agrupadas. `icon` es la ruta dentro de node_modules/devicon/icons
 * (sin .svg) o `custom:<nombre>` para los SVG de src/icons.
 */
export interface Tech { name: string; icon: string }

export const techGroups: Tech[][] = [
  [
    { name: 'Java', icon: 'java/java-original' },
    { name: 'Kotlin', icon: 'kotlin/kotlin-original' },
    { name: 'C#', icon: 'csharp/csharp-original' },
    { name: 'C++', icon: 'cplusplus/cplusplus-original' },
    { name: 'Python', icon: 'python/python-original' },
    { name: 'JavaScript', icon: 'javascript/javascript-original' },
    { name: 'PHP', icon: 'php/php-original' },
    { name: 'HTML', icon: 'html5/html5-original' },
    { name: 'CSS', icon: 'css3/css3-original' },
    { name: 'XML', icon: 'xml/xml-original' },
    { name: 'SQL', icon: 'azuresqldatabase/azuresqldatabase-original' },
  ],
  [
    { name: 'VS Code', icon: 'vscode/vscode-original' },
    { name: 'Visual Studio', icon: 'visualstudio/visualstudio-original' },
    { name: 'IntelliJ IDEA', icon: 'intellij/intellij-original' },
    { name: 'Android Studio', icon: 'androidstudio/androidstudio-original' },
    { name: 'Eclipse', icon: 'eclipse/eclipse-original' },
    { name: 'Anaconda', icon: 'anaconda/anaconda-original' },
    { name: 'FileZilla', icon: 'filezilla/filezilla-original' },
    { name: 'VirtualBox', icon: 'custom:virtualbox' },
    { name: 'Obsidian', icon: 'custom:obsidian' },
  ],
  [
    { name: 'MySQL', icon: 'mysql/mysql-original' },
    { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-original' },
    { name: 'DynamoDB', icon: 'dynamodb/dynamodb-original' },
    { name: 'AWS', icon: 'amazonwebservices/amazonwebservices-original-wordmark' },
    { name: 'Docker', icon: 'docker/docker-original' },
    { name: 'Linux', icon: 'linux/linux-original' },
    { name: 'Windows Server', icon: 'windows11/windows11-original' },
    { name: 'WordPress', icon: 'wordpress/wordpress-original' },
  ],
  [
    { name: 'Git', icon: 'git/git-original' },
    { name: 'GitHub', icon: 'github/github-original' },
    { name: 'Claude', icon: 'custom:claude' },
    { name: 'Gemini', icon: 'custom:gemini' },
  ],
];

export const techCount = techGroups.flat().length;

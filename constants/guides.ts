import React from 'react';
import type { Guide } from '../types';

// FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
const PythonIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-full h-full" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V5.75A2.25 2.25 0 0018 3.5H6A2.25 2.25 0 003.75 5.75v12.5A2.25 2.25 0 006 20.25z" })
    )
);

// FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
const NodeJSIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-full h-full" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9.75l-9-5.25m0 0l9 5.25m9-5.25l-9 5.25M9 12l-9-5.25" })
    )
);

// FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
const DockerIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-full h-full" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" })
    )
);

// FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
const GitIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-full h-full" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5" })
    )
);


export type ToolId = 'python' | 'nodejs' | 'docker' | 'git';

export const guides: Record<ToolId, Guide> = {
    python: {
        id: 'python',
        name: 'Python',
        // FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
        icon: React.createElement(PythonIcon),
        description: '一份在 Windows 上安装和配置 Python 环境的完整指南，包括 pip 和虚拟环境的管理。',
        installation: {
            title: '推荐安装方法',
            steps: [
                {
                    title: '从官网下载安装包',
                    description: '访问 <a href="https://www.python.org/downloads/windows/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Python 官网 Windows 下载页面</a>，下载最新的稳定版安装程序（Installer）。',
                },
                {
                    title: '运行安装程序',
                    description: '双击运行下载的 <code>.exe</code> 文件。在安装向导的第一个界面，务必勾选 <strong>"Add Python to PATH"</strong> 或 <strong>"Add python.exe to PATH"</strong> 选项。这是解决 "python 不是内部或外部命令" 问题的关键。然后点击 "Install Now" 进行默认安装。',
                },
                {
                    title: '禁用路径长度限制 (可选但推荐)',
                    description: '安装完成后，安装向导最后一步可能会出现 "Disable path length limit" 的选项。点击它可以解除 Windows 对路径长度的260个字符的限制，避免未来可能因路径过长导致的问题。'
                }
            ]
        },
        verification: [
             {
                title: '验证 Python 安装',
                description: '打开新的命令提示符 (CMD) 或 PowerShell 窗口，输入以下命令：',
                code: 'python --version'
            },
            {
                title: '验证 Pip 安装',
                description: 'Pip 是 Python 的包管理器，通常会随 Python 一起安装。输入以下命令验证：',
                code: 'pip --version'
            }
        ],
        problems: [
            {
                title: '错误: "python" 不是内部或外部命令',
                description: '这是最常见的问题，意味着系统的环境变量 PATH 中没有包含 Python 的安装路径。',
                solutions: [
                    {
                        title: '解决方案一：重新安装',
                        description: '最简单的方法是重新运行安装包，确保在第一步勾选了 <strong>"Add Python to PATH"</strong>。',
                    },
                    {
                        title: '解决方案二：手动添加环境变量',
                        description: `
                        <ol class="list-decimal list-inside space-y-2">
                            <li>找到 Python 安装路径。默认通常在 <code>C:\\Users\\你的用户名\\AppData\\Local\\Programs\\Python\\PythonXX</code> 和 <code>...\\Scripts\\</code> 目录下。</li>
                            <li>在 Windows 搜索框中搜索“环境变量”，选择“编辑系统环境变量”。</li>
                            <li>在弹出的窗口中，点击“环境变量”按钮。</li>
                            <li>在“系统变量”区域找到并双击 "Path" 变量。</li>
                            <li>点击“新建”，然后将你的 Python 安装路径（例如 <code>C:\\...\\Python311</code>）和 Scripts 路径（例如 <code>C:\\...\\Python311\\Scripts</code>）分别添加进去。</li>
                            <li>一路点击“确定”保存。<strong>重启所有已打开的命令行窗口</strong>后生效。</li>
                        </ol>`,
                    }
                ]
            },
            {
                title: 'pip 安装包时 SSL 错误或网络超时',
                description: '由于网络原因，从官方 PyPI 源下载包可能会很慢或失败。',
                solutions: [
                    {
                        title: '解决方案：更换为国内镜像源',
                        description: '可以临时使用国内镜像源，或者设置为永久配置。',
                        code: `# 临时使用清华源安装 aiohttp
pip install -i https://pypi.tuna.tsinghua.edu.cn/simple aiohttp

# 永久设置为清华源
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple`,
                        language: 'bash'
                    }
                ]
            },
            {
                title: '安装需要编译的包失败 (如 aiohttp, numpy)',
                description: '某些 Python 包需要 C/C++ 编译器进行编译安装。如果系统缺少编译环境，会报错 "error: Microsoft Visual C++ 14.0 or greater is required"。',
                solutions: [
                    {
                        title: '解决方案：安装 Microsoft C++ Build Tools',
                        description: '访问 <a href="https://visualstudio.microsoft.com/visual-cpp-build-tools/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Visual Studio 官网</a>，下载 "Build Tools for Visual Studio"。在安装时，勾选 "使用 C++ 的桌面开发" 工作负载，然后安装即可。',
                    }
                ]
            }
        ]
    },
    nodejs: {
        id: 'nodejs',
        name: 'Node.js & npm',
        // FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
        icon: React.createElement(NodeJSIcon),
        description: '指导如何在 Windows 上正确安装 Node.js 和 npm，并解决常见的权限和网络问题。',
        installation: {
            title: '推荐安装方法',
            steps: [
                {
                    title: '从官网下载安装包',
                    description: '访问 <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Node.js 官网</a>，推荐下载 <strong>LTS (长期支持)</strong> 版本的 Windows Installer (<code>.msi</code>)。',
                },
                {
                    title: '运行安装程序',
                    description: '双击运行下载的 <code>.msi</code> 文件，按照向导一路点击 "Next" 即可。安装程序会自动将 Node.js 和 npm 添加到系统环境变量中。',
                },
                {
                    title: '安装额外工具 (可选但推荐)',
                    description: '在安装过程中，有一个步骤会询问是否 "Automatically install the necessary tools"。建议勾选此项。它会自动安装 Python 和 Visual Studio Build Tools，这对于编译某些原生 Node.js 模块 (node-gyp) 非常重要。'
                }
            ]
        },
        verification: [
            {
                title: '验证 Node.js 安装',
                description: '打开新的命令提示符 (CMD) 或 PowerShell 窗口，输入以下命令：',
                code: 'node -v'
            },
            {
                title: '验证 npm 安装',
                description: 'npm 会随 Node.js 一起安装。输入以下命令验证：',
                code: 'npm -v'
            }
        ],
        problems: [
            {
                title: 'npm 安装包时权限错误 (EPERM)',
                description: '在 C 盘（特别是 Program Files）等受保护的目录下执行 npm 全局安装时，常会因权限不足而失败。',
                solutions: [
                    {
                        title: '解决方案一：使用管理员权限的 PowerShell',
                        description: '右键点击 PowerShell 图标，选择“以管理员身份运行”，然后再执行 <code>npm install -g &lt;package_name&gt;</code>。',
                    },
                    {
                        title: '解决方案二：更改 npm 全局安装目录',
                        description: `
                        <p>这是更推荐的“一劳永逸”的方法，将全局包安装到用户目录下，避免权限问题。</p>
                        <ol class="list-decimal list-inside space-y-2">
                            <li>在你的用户目录下（如 <code>C:\\Users\\你的用户名</code>）创建两个新文件夹：<code>node_global</code> 和 <code>node_cache</code>。</li>
                            <li>执行以下两条命令配置 npm：</li>
                        </ol>`,
                        code: `npm config set prefix "C:\\Users\\你的用户名\\node_global"
npm config set cache "C:\\Users\\你的用户名\\node_cache"`,
                        language: 'bash'
                    },
                    {
                        title: '（接上一步）配置环境变量',
                        description: `
                        <ol class="list-decimal list-inside space-y-2">
                            <li>将新的全局目录 <code>C:\\Users\\你的用户名\\node_global</code> 添加到系统环境变量的 Path 中。</li>
                            <li><strong>重启所有已打开的命令行窗口</strong>后，你就可以 без管理员权限进行全局安装了。</li>
                        </ol>`
                    }
                ]
            },
            {
                title: 'npm 安装缓慢或失败',
                description: '与 Python 的 pip 类似，npm 官方源在国外，国内访问可能较慢。',
                solutions: [
                    {
                        title: '解决方案：使用 nrm 或手动切换淘宝镜像',
                        description: '推荐使用 <code>nrm</code> 工具来管理和切换 npm 源。',
                        code: `# 1. 全局安装 nrm
npm install -g nrm

# 2. 查看可用源
nrm ls

# 3. 切换到 taobao 源
nrm use taobao

# 4. (可选) 测试速度
nrm test`,
                        language: 'bash'
                    }
                ]
            },
            {
                title: 'node-gyp rebuild 错误',
                description: '安装需要编译原生 C++ 插件的包 (如 <code>node-sass</code>) 时，会遇到此错误，通常是缺少编译工具链。',
                solutions: [
                    {
                        title: '解决方案：安装 windows-build-tools',
                        description: '以<strong>管理员权限</strong>打开 PowerShell，运行以下命令，它会自动安装所需的 Python 和 C++ build tools。',
                        code: 'npm install --global --production windows-build-tools',
                        language: 'bash'
                    }
                ]
            }
        ]
    },
    docker: {
        id: 'docker',
        name: 'Docker',
        // FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
        icon: React.createElement(DockerIcon),
        description: '在 Windows 上安装 Docker Desktop 的先决条件和步骤，重点介绍基于 WSL 2 的现代 Docker 环境。',
        installation: {
            title: '推荐安装方法 (基于 WSL 2)',
            steps: [
                {
                    title: '启用 Hyper-V 和虚拟机平台功能',
                    description: '以<strong>管理员权限</strong>打开 PowerShell，执行以下命令启用所需功能，然后<strong>重启电脑</strong>。',
                    code: `dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart`,
                    language: 'powershell'
                },
                {
                    title: '安装 WSL 2 并设置为默认版本',
                    description: '继续在管理员 PowerShell 中执行以下命令来安装 WSL 2 并将其设为默认。',
                    code: `# 安装 WSL 2
wsl --install

# 将 WSL 2 设置为默认版本
wsl --set-default-version 2`,
                    language: 'powershell'
                },
                {
                    title: '下载并安装 Docker Desktop',
                    description: '访问 <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Docker 官网</a> 下载 Docker Desktop for Windows。双击运行安装包，安装过程中确保勾选 "Use WSL 2 instead of Hyper-V (recommended)" 选项。',
                }
            ]
        },
        verification: [
            {
                title: '验证 Docker 安装',
                description: '安装完成后，启动 Docker Desktop。待其右下角鲸鱼图标静止后，打开命令行窗口，输入：',
                code: 'docker --version'
            },
            {
                title: '运行 Hello World 镜像',
                description: '运行一个测试镜像来确认 Docker 是否能正常拉取和运行容器。',
                code: 'docker run hello-world'
            }
        ],
        problems: [
            {
                title: '错误: Hardware assisted virtualization and data execution protection must be enabled in the BIOS',
                description: '这是因为电脑的 CPU 虚拟化功能没有在 BIOS/UEFI 中开启。',
                solutions: [
                    {
                        title: '解决方案：进入 BIOS/UEFI 开启虚拟化',
                        description: `
                        <ol class="list-decimal list-inside space-y-2">
                            <li>重启电脑，在开机时按特定键（通常是 <code>F2</code>, <code>F10</code>, <code>DEL</code> 或 <code>ESC</code>）进入 BIOS/UEFI 设置。</li>
                            <li>寻找类似 "Virtualization Technology", "Intel VT-x", "AMD-V" 的选项，将其状态设置为 "Enabled"。</li>
                            <li>保存设置并退出，电脑将重启。</li>
                        </ol>`
                    }
                ]
            },
            {
                title: 'Docker Desktop 启动卡在 "starting..."',
                description: '这通常与 WSL 2 的状态有关，或者与之前的 Hyper-V 配置冲突。',
                solutions: [
                    {
                        title: '解决方案：重置 WSL',
                        description: '在 PowerShell 中尝试执行 <code>wsl --shutdown</code>，然后重新启动 Docker Desktop。如果问题依旧，可能需要卸载并重新安装 WSL 发行版或 Docker Desktop。',
                    }
                ]
            },
            {
                title: '网络问题: docker pull 缓慢或超时',
                description: '从 Docker Hub 拉取镜像可能因网络问题受阻。',
                solutions: [
                    {
                        title: '解决方案：配置国内镜像加速器',
                        description: `
                        <ol class="list-decimal list-inside space-y-2">
                            <li>右键点击系统托盘的 Docker 图标，选择 "Settings"。</li>
                            <li>进入 "Docker Engine" 标签页。</li>
                            <li>在右侧的 JSON 配置文件中，添加 <code>"registry-mirrors"</code> 字段。例如使用阿里云或网易云的加速器地址。</li>
                        </ol>`,
                        code: `{
  "registry-mirrors": [
    "https://hub-mirror.c.163.com",
    "https://mirror.baidubce.com"
  ]
}`,
                        language: 'json'
                    },
                    {
                      title: '(接上一步) 应用并重启',
                      description: '点击 "Apply & Restart" 保存配置。Docker 将会重启并使用新的镜像源。'
                    }
                ]
            }
        ]
    },
    git: {
        id: 'git',
        name: 'Git',
        // FIX: Replaced JSX syntax with React.createElement to be valid in a .ts file and fix parsing errors.
        icon: React.createElement(GitIcon),
        description: '在 Windows 上安装、配置 Git，并处理常见的 SSH 密钥和行尾符问题。',
        installation: {
            title: '推荐安装方法',
            steps: [
                {
                    title: '从官网下载安装包',
                    description: '访问 <a href="https://git-scm.com/download/win" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">Git 官网</a> 下载最新的 Windows 版本。',
                },
                {
                    title: '运行安装程序',
                    description: '运行安装包。在安装过程中，大部分选项可以保持默认。关键步骤包括：<br/>- <strong>Choosing the default editor used by Git</strong>: 推荐选择 VS Code 或其他你熟悉的编辑器。<br/>- <strong>Adjusting your PATH environment</strong>: 推荐选择 "Git from the command line and also from 3rd-party software"，这会将 Git 添加到系统 PATH 中。<br/>- <strong>Configuring the line ending conversions</strong>: 推荐选择 "Checkout Windows-style, commit Unix-style line endings"。',
                },
            ]
        },
        verification: [
            {
                title: '验证 Git 安装',
                description: '打开新的命令提示符 (CMD)、PowerShell 或 Git Bash 窗口，输入：',
                code: 'git --version'
            },
            {
                title: '配置用户信息',
                description: '首次使用 Git 前，必须配置你的用户名和邮箱，这会出现在你的每一次提交中。',
                code: `git config --global user.name "Your Name"
git config --global user.email "youremail@example.com"`,
                language: 'bash'
            }
        ],
        problems: [
            {
                title: 'SSH 密钥问题: "permission denied (publickey)"',
                description: '在使用 SSH 协议与 GitHub/GitLab 等平台交互时，如果 SSH 密钥未正确生成或配置，会导致权限拒绝。',
                solutions: [
                    {
                        title: '解决方案：生成并配置 SSH 密钥',
                        description: `
                        <ol class="list-decimal list-inside space-y-2">
                            <li>打开 Git Bash。</li>
                            <li>运行命令 <code>ssh-keygen -t rsa -b 4096 -C "your_email@example.com"</code>，然后一路回车使用默认设置。</li>
                            <li>密钥会生成在你的用户目录下的 <code>.ssh</code> 文件夹中（如 <code>C:/Users/你的用户名/.ssh/</code>）。<code>id_rsa</code> 是私钥，<code>id_rsa.pub</code> 是公钥。</li>
                            <li>复制 <code>id_rsa.pub</code> 文件中的<strong>全部内容</strong>。</li>
                            <li>登录到你的 GitHub/GitLab 账户，进入 "Settings" -> "SSH and GPG keys"，点击 "New SSH key"，将复制的内容粘贴进去并保存。</li>
                            <li>在 Git Bash 中运行 <code>ssh -T git@github.com</code> 测试连接。如果看到 "Hi username! You've successfully authenticated..."，则表示配置成功。</li>
                        </ol>`
                    }
                ]
            },
            {
                title: '行尾符问题 (CRLF vs LF)',
                description: 'Windows 使用 CRLF (回车+换行) 作为行尾符，而 Linux/macOS 使用 LF (换行)。这可能导致 Git 认为文件被修改，即使内容没有变化。',
                solutions: [
                    {
                        title: '解决方案：配置 core.autocrlf',
                        description: '在安装 Git 时选择推荐选项 ("Checkout Windows-style, commit Unix-style line endings") 通常能解决此问题。如果需要手动配置，可以运行以下命令：',
                        code: `# (推荐) 在 Windows 上配置
git config --global core.autocrlf true`,
                        language: 'bash'
                    }
                ]
            }
        ]
    }
};

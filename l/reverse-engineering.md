# Awesome Reverse Engineering

> Curated reverse-engineering tools and learning resources for binaries, apps, firmware, formats, and protocols.

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/reverse-engineering/) | [Source ↗](https://github.com/morluto/awesome-reverse-engineering)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [usb-rea](../r/emirmrkaljevic~usb-rea.md) | 1,700 | +1,095 | +1,529 |  |
| 2 | [Chrome DevTools MCP](../r/chromedevtools~chrome-devtools-mcp.md) | 64,760 | +811 | +5,358 | +12,108 |
| 3 | [Ghidra](../r/nationalsecurityagency~ghidra.md) | 104,049 | +551 | +2,705 | +24,299 |
| 4 | [mitmproxy](../r/mitmproxy~mitmproxy.md) | 48,095 | +331 | +906 | +2,932 |
| 5 | [Magika](../r/google~magika.md) | 19,108 | +171 | +258 | +500 |
| 6 | [CyberChef](../r/gchq~cyberchef.md) | 36,876 | +84 | +368 | +914 |
| 7 | [ImHex](../r/werwolv~imhex.md) | 56,458 | +74 | +446 | +1,736 |
| 8 | [JADX](../r/skylot~jadx.md) | 52,463 | +70 | +497 | +1,817 |
| 9 | [IDA Pro MCP](../r/mrexodia~ida-pro-mcp.md) | 13,881 | +68 | +328 | +1,520 |
| 10 | [x64dbg](../r/x64dbg~x64dbg.md) | 50,700 | +64 | +340 | +1,085 |

## Table of Contents

- [AI-assisted analysis](#ai-assisted-analysis)
- [Android and managed code](#android-and-managed-code)
- [Binary diffing and patch analysis](#binary-diffing-and-patch-analysis)
- [Debuggers](#debuggers)
- [Deobfuscation and anti-analysis](#deobfuscation-and-anti-analysis)
- [Dynamic instrumentation and tracing](#dynamic-instrumentation-and-tracing)
- [File formats](#file-formats)
- [File identification and triage](#file-identification-and-triage)
- [Firmware and hardware](#firmware-and-hardware)
- [Game reverse engineering](#game-reverse-engineering)
- [Instruction lifting and semantics](#instruction-lifting-and-semantics)
- [Language runtimes and packagers](#language-runtimes-and-packagers)
- [Learning](#learning)
- [Malware analysis](#malware-analysis)
- [Native analysis](#native-analysis)
- [Related lists](#related-lists)
- [Symbolic execution and formal analysis](#symbolic-execution-and-formal-analysis)
- [Web and protocols](#web-and-protocols)
- [iOS and macOS](#ios-and-macos)

## AI-assisted analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Chrome DevTools MCP](../r/chromedevtools~chrome-devtools-mcp.md) | Chrome DevTools for coding agents | 64,760 | +811 |
| [IDA Pro MCP](../r/mrexodia~ida-pro-mcp.md) | AI-powered reverse engineering assistant that bridges IDA Pro with language models through MCP. | 13,881 | +68 |
| [GhidraMCP](../r/lauriewired~ghidramcp.md) | MCP Server for Ghidra | 12,401 | +55 |
| [Ghidra MCP Server](../r/bethington~ghidra-mcp.md) | Ghidra MCP Server — 200+ MCP tools for AI-powered reverse engineering. GUI plugin + headless server, lazy tool loading,  | 6,574 | +40 |
| [Hex-Rays IDA MCP](../r/hexrayssa~ida-mcp.md) | Official Hex-Rays IDA MCP Server. | 1,865 | +27 |
| [JADX-AI-MCP](../r/zinja-coder~jadx-ai-mcp.md) | Plugin for JADX to integrate MCP server | 3,122 | +11 |
| [RES](../r/alextnetto~res.md) | Agent skill to reverse engineer a SaaS product through the browser into a knowledge base for rebuilding it: screens, rul | 348 | +8 |
| [Gepetto](../r/justicerage~gepetto.md) | IDA plugin which queries language models to speed up reverse-engineering | 3,504 | +3 |
| [jdx](https://github.com/MohammadMD1383/jdx) | An IDE for AI agents — CLI that answers what a JVM classpath contains: inherited members, method bodies from sources or  | 4 | +2 |
| [OpenDeviceDB](https://github.com/opendevicedb/opendevicedb) | Open directory of 32,000+ devices whose protocols or firmware are already open (OpenWrt, LineageOS, coreboot, QMK, Zigbe | 59 | +2 |
| [radare2 MCP](../r/radareorg~radare2-mcp.md) | MCP stdio server for radare2 | 400 | +0 |
| [re-audit](https://github.com/TLSRUF/re-audit) | Static, reverse-engineering-assisted vulnerability triage for AI agents -- CLI + MCP server, no Ghidra required. For fil | 1 | +0 |
| [ReverseAI](https://github.com/dagoSte/reverseai) | Static reverse engineering of untrusted files with verifiable, byte-anchored evidence. Open tools (Ghidra, JADX, LIEF, Y | 19 | +0 |

[Back to top](#awesome-reverse-engineering)

## Android and managed code

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [JADX](../r/skylot~jadx.md) | Dex to Java decompiler | 52,463 | +70 |
| [Apktool](../r/ibotpeaches~apktool.md) | A tool for reverse engineering Android apk files | 27,711 | +59 |
| [ILSpy](../r/icsharpcode~ilspy.md) | .NET Decompiler with support for PDB generation, ReadyToRun, Metadata (&more) - cross-platform! | 27,414 | +51 |
| [MobSF](../r/mobsf~mobile-security-framework-mobsf.md) | Mobile Security Framework (MobSF) is an automated, all-in-one mobile application (Android/iOS/Windows) pen-testing, malw | 22,603 | +46 |
| [dnSpyEx](../r/dnspyex~dnspy.md) | Unofficial revival of the well known .NET debugger and assembly editor, dnSpy | 11,717 | +40 |
| [Vineflower](../r/vineflower~vineflower.md) | Modern Java decompiler aiming to be as accurate as possible, with an emphasis on output quality. Fork of the Fernflower  | 2,537 | +13 |
| [Androguard](../r/androguard~androguard.md) | Reverse engineering and pentesting for Android applications  | 6,517 | +12 |
| [Recaf](../r/col-e~recaf.md) | The modern Java bytecode editor | 7,526 | +8 |
| [AsmResolver](../r/washi1337~asmresolver.md) | A library for creating, reading and editing PE files and .NET modules. | 1,150 | +5 |
| [CFR](../r/leibnitz27~cfr.md) | This is the public repository for the CFR Java decompiler | 2,777 | +3 |
| [Medusa](../r/ch0pin~medusa.md) | Mobile Edge-Dynamic Unified Security Analysis | 2,393 | +1 |

[Back to top](#awesome-reverse-engineering)

## Binary diffing and patch analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Diaphora](../r/joxeankoret~diaphora.md) | Diaphora, the most advanced Free and Open Source program diffing tool. | 4,501 | +7 |
| [BinDiff](../r/google~bindiff.md) | Quickly find differences and similarities in disassembled code | 3,277 | +4 |
| [Binlex](../r/c3rb3ru5d3d53c~binlex.md) | A Binary Genetic Traits Lexer Framework | 612 | +2 |
| [ghidriff](../r/clearbluejar~ghidriff.md) | Python Command-Line Ghidra Binary Diffing Engine | 838 | +0 |

[Back to top](#awesome-reverse-engineering)

## Debuggers

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [x64dbg](../r/x64dbg~x64dbg.md) | An open-source user mode debugger for Windows. Optimized for reverse engineering and malware analysis. | 50,700 | +64 |
| [pwndbg](../r/pwndbg~pwndbg.md) | Exploit Development and Reverse Engineering with GDB & LLDB Made Easy | 11,323 | +15 |
| [rr](../r/rr-debugger~rr.md) | Record and Replay Framework | 10,804 | +12 |
| [GEF](../r/hugsy~gef.md) | GEF (GDB Enhanced Features) - a modern experience for GDB with advanced debugging capabilities for exploit devs & revers | 8,485 | +11 |

[Back to top](#awesome-reverse-engineering)

## Deobfuscation and anti-analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [PE-sieve](../r/hasherezade~pe-sieve.md) | Scans a given process. Recognizes and dumps a variety of potentially malicious implants (replaced/injected PEs, shellcod | 3,993 | +11 |
| [ScyllaHide](https://github.com/x64dbg/ScyllaHide) | Advanced usermode anti-anti-debugger. Forked from https://bitbucket.org/NtQuery/scyllahide | 4,431 | +6 |
| [HollowsHunter](../r/hasherezade~hollows_hunter.md) | Scans all running processes. Recognizes and dumps a variety of potentially malicious implants (replaced/implanted PEs, s | 2,460 | +5 |
| [Al-Khaser](../r/ayoubfaouzi~al-khaser.md) | Public malware techniques used in the wild: Virtual Machine, Emulation, Debuggers, Sandbox detection.  | 7,213 | +2 |
| [Scylla](https://github.com/NtQuery/Scylla) | Imports Reconstructor | 1,470 | +0 |
| [de4dot](https://github.com/de4dot/de4dot) | .NET deobfuscator and unpacker. | 7,412 | -1 |

[Back to top](#awesome-reverse-engineering)

## Dynamic instrumentation and tracing

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Frida](../r/frida~frida.md) | Main repo for hosting release binaries | 23,340 | +54 |
| [System Informer](../r/winsiderss~systeminformer.md) | A free, powerful, multi-purpose tool that helps you monitor system resources, debug software and detect malware. Brought | 16,836 | +43 |
| [bpftrace](../r/bpftrace~bpftrace.md) | High-level tracing language for Linux | 10,482 | +4 |
| [strace](../r/strace~strace.md) | strace is a diagnostic, debugging and instructional userspace utility for Linux | 2,748 | +4 |
| [r2frida](../r/nowsecure~r2frida.md) | Radare2 and Frida better together. | 1,470 | +3 |
| [DynamoRIO](../r/dynamorio~dynamorio.md) | Dynamic Instrumentation Tool Platform | 3,233 | +1 |
| [uftrace](../r/namhyung~uftrace.md) | Function graph tracer for C/C++/Rust/Python | 3,508 | +1 |
| [QBDI](../r/qbdi~qbdi.md) | A Dynamic Binary Instrumentation framework based on LLVM. | 1,849 | +0 |
| [TinyTracer](../r/hasherezade~tiny_tracer.md) | A Pin Tool for tracing API calls etc | 1,723 | +0 |

[Back to top](#awesome-reverse-engineering)

## File formats

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [CyberChef](../r/gchq~cyberchef.md) | The Cyber Swiss Army Knife - a web app for encryption, encoding, compression and data analysis | 36,876 | +84 |
| [ImHex](../r/werwolv~imhex.md) | 🔍 A Hex Editor for Reverse Engineers, Programmers and people who value their retinas when working at 3 AM. | 56,458 | +74 |
| [ExifTool](../r/exiftool~exiftool.md) | ExifTool meta information reader/writer | 5,477 | +32 |
| [pyelftools](../r/eliben~pyelftools.md) | Parsing ELF and DWARF in Python | 2,303 | +3 |
| [Hex Fiend](https://github.com/HexFiend/HexFiend) | A fast and clever hex editor for macOS | 5,924 | +2 |
| [Construct](https://github.com/construct/construct) | Construct: Declarative data structures for python that allow symmetric parsing and building | 1,027 | +1 |
| [bincopy](../r/eerimoq~bincopy.md) | Mangling of various file formats that conveys binary information (Motorola S-Record, Intel HEX, TI-TXT, Verilog VMEM, EL | 128 | +0 |
| [Reclay](https://github.com/nazeeh111/Reclay) | Infer binary file structure from examples and build standalone editors in a browser. | 0 | +0 |

[Back to top](#awesome-reverse-engineering)

## File identification and triage

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Magika](../r/google~magika.md) | Fast and accurate AI powered file content types detection  | 19,108 | +171 |
| [Detect It Easy](../r/horsicq~detect-it-easy.md) | Program for determining types of files for Windows, Linux and MacOS. | 12,237 | +56 |
| [capa](../r/mandiant~capa.md) | The FLARE team's open-source tool to identify capabilities in executable files. | 6,523 | +55 |
| [FLOSS](../r/mandiant~flare-floss.md) | FLARE Obfuscated String Solver - Automatically extract obfuscated strings from malware. | 4,280 | +12 |
| [PE-bear](../r/hasherezade~pe-bear.md) | Portable Executable reversing tool with a friendly GUI  | 3,944 | +10 |
| [LIEF](../r/lief-project~lief.md) | LIEF - Library to Instrument Executable Formats (C++, Python, Rust) | 5,720 | +5 |
| [pefile](../r/erocarrera~pefile.md) | pefile is a Python module to read and work with PE (Portable Executable) files | 2,099 | +4 |
| [checksec](../r/slimm609~checksec.md) | Checksec | 2,423 | +2 |
| [hexvero](https://github.com/maximilianfeix/hexvero) | Know what changed inside your Electron release: diff two builds for IPC, preload, windows, fuses and hosts, with file:li | 10 | +0 |

[Back to top](#awesome-reverse-engineering)

## Firmware and hardware

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [usb-rea](../r/emirmrkaljevic~usb-rea.md) | Reverse Engineer any USB gadget: capture vendor-app traffic, infer the protocol with evidence, generate an open Python/l | 1,700 | +1,095 |
| [Renode](../r/renode~renode.md) | Renode - Antmicro's open source simulation and virtual development framework for complex embedded systems | 3,329 | +31 |
| [Proxmark3](../r/rfidresearchgroup~proxmark3.md) | Iceman Fork - Proxmark3 | 6,368 | +26 |
| [Binwalk](../r/refirmlabs~binwalk.md) | Firmware Analysis Tool | 14,846 | +24 |
| [UEFITool](../r/longsoft~uefitool.md) | UEFI firmware image viewer and editor | 5,874 | +18 |
| [EMBA](../r/e-m-b-a~emba.md) | EMBA - The firmware security analyzer | 3,818 | +9 |
| [ChipWhisperer](../r/newaetech~chipwhisperer.md) | ChipWhisperer - the complete open-source toolchain for side-channel power analysis and glitching attacks | 1,652 | +7 |
| [esptool](../r/espressif~esptool.md) | Serial utility for flashing, provisioning, and interacting with Espressif SoCs | 6,612 | +7 |
| [FACT](../r/fkie-cad~fact_core.md) | Firmware Analysis and Comparison Tool | 1,486 | +5 |
| [Glasgow Interface Explorer](../r/glasgowembedded~glasgow.md) | 301 Moved Permanently | 2,260 | +4 |
| [Treasure Map](../r/joeyzzzzzz~treasure-map.md) | A firmware map for your AI agent, served over MCP. Finds dangerous call sites across a whole firmware image and diffs tw | 113 | +4 |
| [FirmAE](../r/pr0v3rbs~firmae.md) | Towards Large-Scale Emulation of IoT Firmware for Dynamic Analysis | 989 | +3 |
| [unblob](../r/onekey-sec~unblob.md) | Extract files from any kind of container formats | 2,684 | +3 |
| [Facedancer](../r/greatscottgadgets~facedancer.md) | Implement your own USB device in Python, supported by a hardware peripheral such as Cynthion or GreatFET | 1,050 | +2 |
| [HALucinator](https://github.com/halucinator/halucinator) | Main HALucinator branch | 66 | +1 |
| [Packetry](../r/greatscottgadgets~packetry.md) | A fast, intuitive USB 2.0 protocol analysis application for use with Cynthion. | 304 | +1 |
| [ripcord](https://github.com/DavidClawson/ripcord) | Firmware reverse-engineering pipeline: opaque binary in, queryable fact warehouse out. Ghidra + DuckDB + execution-verif | 3 | +1 |
| [avatar2](https://github.com/avatartwo/avatar2) | Python core of avatar² | 587 | +0 |
| [CMSIS-SVD Python parser](../r/cmsis-svd~cmsis-svd.md) | CMSIS-SVD tools | 1,213 | +0 |
| [OFRAK](../r/redballoonsecurity~ofrak.md) | OFRAK: unpack, modify, and repack binaries. | 2,090 | +0 |

[Back to top](#awesome-reverse-engineering)

## Game reverse engineering

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [rea-games](../r/erkamyaman~rea-games.md) | Reverse-engineer any game, rebuild it in any engine (web, Rust, Godot) and prove the rebuild plays the same, frame by fr | 947 | +57 |
| [AssetRipper](../r/assetripper~assetripper.md) | GUI application to analyze game files | 9,217 | +32 |
| [Cheat Engine](https://github.com/cheat-engine/cheat-engine) | Cheat Engine. A development environment focused on modding | 19,706 | +28 |
| [FModel](../r/4sval~fmodel.md) | Unreal Engine Archives Explorer | 3,539 | +22 |
| [GDRE Tools](../r/gdretools~gdsdecomp.md) | Godot reverse engineering tools | 4,623 | +19 |
| [Il2CppDumper](https://github.com/Perfare/Il2CppDumper) | Unity il2cpp reverse engineer | 9,795 | +19 |
| [Source 2 Viewer](../r/valveresourceformat~valveresourceformat.md) | Source 2 Viewer (S2V) is an all-in-one tool to browse VPK archives, view, extract, and decompile Source 2 assets, includ | 2,659 | +15 |
| [vgmstream](../r/vgmstream~vgmstream.md) | vgmstream - A library for playback of various streamed audio formats used in video games. | 2,380 | +10 |
| [Il2CppStudio](https://github.com/ningengit/il2cppStudio) | A C# decompiler and analysis suite for Unity IL2CPP binaries though still work in progress | 44 | +5 |
| [ReversePort](https://github.com/laaielichter/Reverseport) | Reverse engineer anything. Port it anywhere. MCP server, CLI and Claude Code plugin for AI coding agents: read Godot .pc | 51 | +4 |
| [Cpp2IL](../r/samboycoding~cpp2il.md) | Work-in-progress tool to reverse unity's IL2CPP toolchain. | 3,199 | +2 |
| [ReClass.NET](https://github.com/ReClassNET/ReClass.NET) | More than a ReClass port to the .NET platform. | 2,246 | +1 |

[Back to top](#awesome-reverse-engineering)

## Instruction lifting and semantics

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Capstone](../r/capstone-engine~capstone.md) | Capstone disassembly/disassembler framework for ARM, ARM64 (ARMv8), Alpha, BPF, Ethereum VM, HPPA, LoongArch, M68K, M680 | 9,300 | +25 |
| [Remill](../r/lifting-bits~remill.md) | Library for lifting machine code to LLVM bitcode | 1,969 | +7 |
| [Keystone](../r/keystone-engine~keystone.md) | Keystone assembler framework: Core (Arm, Arm64, Hexagon, Mips, PowerPC, Sparc, SystemZ & X86) + bindings | 2,680 | +5 |
| [BAP](../r/binaryanalysisplatform~bap.md) | Binary Analysis Platform | 2,266 | +3 |
| [Zydis](../r/zyantific~zydis.md) | Fast and lightweight x86/x86-64 disassembler and code generation library | 4,459 | +3 |
| [Graftline](https://github.com/nazeeh111/graftline) | Extract supported ARM64 Mach-O library code into callable artifacts with explicit contracts and bounded memory. | 1 | +1 |
| [Rewynth](https://github.com/nazeeh111/Rewynth) | Analyze ARM64 behavior, compare edits and export portable C from a local workbench. | 2 | +1 |

[Back to top](#awesome-reverse-engineering)

## Language runtimes and packagers

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Blutter](../r/worawit~blutter.md) | Flutter Mobile Application Reverse Engineering Tool | 2,897 | +10 |
| [hermes-dec](../r/p1sec~hermes-dec.md) | A reverse engineering tool for decompiling and disassembling the React Native Hermes bytecode | 1,276 | +5 |
| [PyLingual](../r/syssec-utd~pylingual.md) | Python decompiler for modern Python versions. | 1,460 | +4 |
| [reFlutter](../r/impact-i~reflutter.md) | Flutter Reverse Engineering Framework | 2,831 | +4 |
| [Heimdall](../r/jon-becker~heimdall-rs.md) | Heimdall is an advanced EVM smart contract toolkit specializing in bytecode analysis and extracting information from unv | 1,656 | +2 |
| [jscdec](https://github.com/8zav3/jscdec) | V8 / Bytenode / Electron .jsc bytecode decompiler to clean JavaScript | 9 | +1 |
| [pycdc](../r/zrax~pycdc.md) | C++ python bytecode disassembler and decompiler | 4,706 | +1 |
| [pyinstxtractor](../r/extremecoders-re~pyinstxtractor.md) | PyInstaller Extractor | 4,551 | +1 |
| [r2flutter](https://github.com/radareorg/r2flutter) | Dart/Flutter support for radare2 | 31 | +1 |
| [Redress](../r/goretk~redress.md) | Redress - A tool for analyzing stripped Go binaries | 1,202 | +1 |
| [xdis](../r/rocky~python-xdis.md) | Python cross-version bytecode library and disassembler | 375 | +1 |
| [GoReSym](../r/mandiant~goresym.md) | Go symbol recovery tool | 1,149 | +0 |
| [Hermit](https://github.com/xV4L3x/hermit) | Interactive toolkit for inspecting, disassembling, decompiling and structurally patching React Native Hermes bytecode; s | 7 | +0 |
| [pyarmor-dump](https://github.com/8zav3/pyarmor-dump) | Recover executable .pyc files from PyArmor-protected Python scripts (PyArmor 7, 8, 9) | 2 | +0 |
| [WhatsABI](../r/shazow~whatsabi.md) | Extract the ABI (and resolve proxies, and get other metadata) from Ethereum bytecode, even without source code. | 1,164 | -1 |

[Back to top](#awesome-reverse-engineering)

## Learning

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Reverse Engineering by Kevin Thomas](../r/mytechnotalent~reverse-engineering.md) | A FREE comprehensive reverse engineering tutorial covering x86, x64, 32-bit/64-bit ARM, 8-bit AVR and 32-bit RISC-V arch | 15,433 | +37 |
| [RPISEC Modern Binary Exploitation](https://github.com/RPISEC/MBE) | Course materials for Modern Binary Exploitation by RPISEC | 6,119 | +3 |
| [Corkami](https://github.com/corkami/pics) | File formats dissections and more... | 11,531 | +1 |
| [Malware Analysis Training](https://github.com/hasherezade/malware_training_vol1) | Materials for Windows Malware Analysis training (volume 1) | 2,115 | +1 |
| [Corkami PoCs](https://github.com/corkami/pocs) | Proof of Concepts (PE, PDF...) | 1,563 | -1 |

[Back to top](#awesome-reverse-engineering)

## Malware analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Volatility 3](../r/volatilityfoundation~volatility3.md) | Volatility 3.0 development | 4,722 | +21 |
| [FLARE-VM](../r/mandiant~flare-vm.md) | A collection of software installations scripts for Windows systems that allows you to easily setup and maintain a revers | 9,460 | +15 |
| [YARA-X](../r/virustotal~yara-x.md) | A rewrite of YARA in Rust. | 1,444 | +14 |
| [CAPE Sandbox](../r/kevoreilly~capev2.md) | Malware Configuration And Payload Extraction | 3,774 | +12 |
| [YARA](../r/virustotal~yara.md) | The pattern matching swiss knife | 10,131 | +12 |
| [oletools](../r/decalage2~oletools.md) | oletools - python tools to analyze MS OLE2 files (Structured Storage, Compound File Binary Format) and MS Office documen | 3,472 | +4 |
| [Speakeasy](../r/mandiant~speakeasy.md) | Windows kernel and user mode emulation. | 2,180 | +4 |
| [Malduck](https://github.com/CERT-Polska/malduck) | 🦆 Malduck is your ducky companion in malware analysis journeys | 368 | +3 |
| [MemProcFS](../r/ufrisk~memprocfs.md) | MemProcFS is an easy and convenient way of analyzing physical memory via API or by viewing the physical memory as files  | 4,455 | +3 |
| [mwemu](../r/mwemuorg~mwemu.md) | x86 malware emulator | 324 | +2 |
| [Didier Stevens Suite](../r/didierstevens~didierstevenssuite.md) | Please no pull requests for this repository. Thanks! | 2,601 | +1 |
| [Dumpulator](https://github.com/mrexodia/dumpulator) | An easy-to-use library for emulating memory dumps. Useful for malware analysis (config extraction, unpacking) and dynami | 903 | +1 |
| [FakeNet-NG](../r/mandiant~flare-fakenet-ng.md) | FakeNet-NG - Next Generation Dynamic Network Analysis Tool | 2,240 | +1 |

[Back to top](#awesome-reverse-engineering)

## Native analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Ghidra](../r/nationalsecurityagency~ghidra.md) | Ghidra is a software reverse engineering (SRE) framework | 104,049 | +551 |
| [radare2](../r/radareorg~radare2.md) | UNIX-like reverse engineering framework and command-line toolset | 25,723 | +42 |
| [Rizin](../r/rizinorg~rizin.md) | UNIX-like reverse engineering framework and command-line toolset. | 4,362 | +30 |
| [Cutter](../r/rizinorg~cutter.md) | Free and Open Source Reverse Engineering Platform powered by rizin | 20,434 | +29 |
| [RetDec](../r/avast~retdec.md) | RetDec is a retargetable machine-code decompiler based on LLVM. | 8,687 | +6 |
| [rev.ng](../r/revng~revng.md) | revng: the core repository of the rev.ng project | 1,843 | +5 |
| [ROPgadget](../r/jonathansalwan~ropgadget.md) | This tool lets you search your gadgets on your binaries to facilitate your ROP exploitation. ROPgadget supports ELF, PE  | 4,537 | +4 |
| [Fission](https://github.com/fission-systems/Fission) | Binary analysis toolkit for AI agents and scripts: disassemble, decompile, emulate, fuzz and verify ELF, PE and Mach-O.  | 39 | +3 |
| [iaito](../r/radareorg~iaito.md) | Official radare2 GUI | 1,775 | +3 |
| [REDasm](../r/redasm-dev~redasm.md) | The Open Source Disassembler | 1,849 | +1 |
| [RESX](../r/ryftenius~resx.md) | Specialized Windows Reverse Engineering Toolkit for Malware Analysis | 114 | +1 |
| [Windissect](https://github.com/razecrs/windissect) | Turns Windows binaries and their PDBs into proven C, C++ and Rust interfaces, with per-build history and diffs. | 41 | +1 |
| [XRef](https://github.com/alex09x/xref) | Ultra Blazing Fast reverse engineering tool for ELF, Mach-O and PE binaries (x86-64, arm64, i386), .NET assemblies and U | 7 | +1 |

[Back to top](#awesome-reverse-engineering)

## Related lists

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Awesome REA (reacher-z)](../r/reacher-z~awesome-rea.md) | Curated tools, case studies and papers for reverse engineering websites, games, apps, binaries, firmware and protocols.  | 4,256 | +56 |
| [Awesome Reverse-Engineered](../r/alexgaoth~awesome-reverse-engineered.md) | Don't reverse engineer it twice. 17,000+ open-source tools built by reverse engineering closed apps, APIs, devices, prot | 1,973 | +42 |
| [Awesome Security Agent Harnesses](../r/ed-marcavage~awesome-security-agent-harnesses.md) | AI pentesting tools, AI SOC and autonomous SOC agents, purple team and red vs blue harnesses, and security agent harness | 124 | +13 |
| [Awesome AI Reverse Engineering](../r/discoverbox~awesome-ai-reverse.md) | AI 辅助逆向工程工具清单，收录 MCP、Skill、插件、Agent 与工作站，覆盖 Web、二进制、移动端、浏览器自动化和流量分析。  | 171 | +3 |
| [Awesome Game File Format Reversing](../r/velocityra~awesome-game-file-format-reversing.md) | Collection of docs/tools/resources for reverse engineering and working with video game file formats. | 256 | +3 |
| [Awesome Embedded Security](https://github.com/hexsecs/awesome-embedded-security) | Curated list of embedded security tools and resources: firmware analysis, reverse engineering, hardware hacking, IoT sec | 92 | +2 |
| [Awesome Cyber Security Heaven](https://github.com/RanaKhan77/awesome-cyber-security-heaven) | Awesome Cyber Security Heaven — one of the larger curated lists of free cybersecurity resources: pentest, OSINT, threat  | 18 | +1 |
| [Awesome REA](https://github.com/kaixinbaba/awesome-rea) | Open-source reverse-engineering projects, reimplementations and compatible alternatives. Primary sources, licenses and h | 40 | +1 |
| [Awesome Reversing by Reversing.ID](../r/reversingid~awesome-reversing.md) | A curated list of awesome reverse engineering resources for various topics | 778 | +1 |
| [Awesome Reverse Engineering and Malware Analysis](../r/zx41r~awesome-reverse-engineering-and-malware-analysis.md) | A verified map of reverse engineering and malware analysis. Disassemblers, unpacking, exploit dev, fuzzing, DFIR, and th | 102 | +0 |
| [Awesome Web Reversing](https://github.com/TheQmaks/awesome-web-reversing) | Verified tools and workflows for runtime JavaScript reverse engineering of modern defended SPAs (2024-2026 anti-bot land | 11 | +0 |

[Back to top](#awesome-reverse-engineering)

## Symbolic execution and formal analysis

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Z3](../r/z3prover~z3.md) | The Z3 Theorem Prover | 13,203 | +50 |
| [angr](../r/angr~angr.md) | A powerful and user-friendly binary analysis platform! | 9,563 | +21 |
| [Unicorn](../r/unicorn-engine~unicorn.md) | Unicorn CPU emulator framework (ARM, AArch64, M68K, Mips, Sparc, PowerPC, RiscV, S390x, TriCore, X86) | 9,700 | +19 |
| [Triton](../r/jonathansalwan~triton.md) | Triton is a dynamic binary analysis library. Build your own program analysis tools, automate your reverse engineering, p | 4,409 | +6 |
| [KLEE](../r/klee~klee.md) | KLEE Symbolic Execution Engine | 3,017 | +3 |
| [Miasm](../r/cea-sec~miasm.md) | Reverse engineering framework in Python | 4,040 | +3 |
| [Qiling](../r/qilingframework~qiling.md) | A True Instrumentable Binary Emulation Framework | 6,220 | +2 |
| [PANDA](../r/panda-re~panda.md) | Platform for Architecture-Neutral Dynamic Analysis | 2,805 | +1 |
| [BINSEC](../r/binsec~binsec.md) | BINSEC binary-level open-source platform | 439 | +0 |
| [S2E](../r/s2e~s2e.md) | S2E: A platform for multi-path program analysis with selective symbolic execution. | 533 | +0 |
| [flare-emu](https://github.com/mandiant/flare-emu) | Archived Unicorn-based emulation helper for IDA Pro, Rizin, and radare2 scripting; analysis-host APIs and Python binding | 955 | -1 |

[Back to top](#awesome-reverse-engineering)

## Web and protocols

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [mitmproxy](../r/mitmproxy~mitmproxy.md) | An interactive TLS-capable intercepting HTTP proxy for penetration testers and software developers. | 48,095 | +331 |
| [Scapy](../r/secdev~scapy.md) | Scapy: the Python-based interactive packet manipulation program & library. | 12,760 | +13 |
| [webcrack](../r/j4k0xb~webcrack.md) | Deobfuscate obfuscator.io, unminify and unpack bundled javascript | 3,116 | +10 |
| [wasm-tools](../r/bytecodealliance~wasm-tools.md) |  CLI and Rust libraries for low-level manipulation of WebAssembly modules  | 1,838 | +7 |
| [boofuzz](../r/jtpereyda~boofuzz.md) | A fork and successor of the Sulley Fuzzing Framework | 2,384 | +6 |
| [friTap](../r/fkie-cad~fritap.md) | Simplifying encrypted traffic analysis for researchers by making protocol decryption effortless. | 587 | +4 |
| [Protobuf Decoder](../r/pawitp~protobuf-decoder.md) | JavaScript-based web UI to decode ad-hoc Protobuf data | 681 | +1 |
| [blackboxprotobuf](../r/nccgroup~blackboxprotobuf.md) | Blackbox Protobuf is a set of tools for working with encoded Protocol Buffers (protobuf) without the matching protobuf d | 747 | +0 |
| [Netzob](https://github.com/netzob/netzob) | Netzob: Protocol Reverse Engineering, Modeling and Fuzzing | 842 | +0 |
| [WABT](../r/webassembly~wabt.md) | The WebAssembly Binary Toolkit | 8,240 | +0 |

[Back to top](#awesome-reverse-engineering)

## iOS and macOS

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [pymobiledevice3](../r/doronz88~pymobiledevice3.md) | Pure python3 implementation for working with iDevices (iPhone, etc...). | 3,292 | +51 |
| [ipsw](../r/blacktop~ipsw.md) | iOS/macOS Research Swiss Army Knife | 4,099 | +16 |
| [objection](../r/sensepost~objection.md) | 📱 objection - runtime mobile exploration | 9,572 | +4 |
| [class-dump](https://github.com/nygard/class-dump) | Generate Objective-C headers from Mach-O files. | 3,595 | +1 |
| [libplist](../r/libimobiledevice~libplist.md) | A library to handle Apple Property List format in binary or XML | 648 | +0 |
| [LLDB scripts by Derek Selander](https://github.com/DerekSelander/LLDB) | A collection of LLDB aliases/regexes and Python scripts to aid in your debugging sessions | 1,881 | +0 |

[Back to top](#awesome-reverse-engineering)

---
*Updated: 2026-12-26 | [View live site ↗](https://patrickclery.com/awesomer/l/reverse-engineering/)*

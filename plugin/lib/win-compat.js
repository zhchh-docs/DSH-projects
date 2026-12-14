/**
 * Windows 兼容垫片（win-compat）。
 *
 * 背景：DSH-projects 面向 macOS/Linux 编写，大量使用 POSIX 专属的
 * process.getuid / process.getgid；Windows 的 Node 没有这两个 API，
 * 一经调用抛 TypeError: process.getuid is not a function，插件无法激活。
 *
 * 方案：在本文件里补齐缺失的函数，返回 0（root 语义）——
 * Windows 下 fs.Stats 的 uid/gid 本就恒为 0，归属校验可自然通过；
 * 真正的权限位校验（stat.mode & 0o077）在 win32 无意义，
 * 由各调用方按 process.platform === 'win32' 自行跳过。
 *
 * 引入约定：必须放在 lib/index.js 所有 import 的最前面——
 * ESM 按声明顺序求值，首行引入可保证其余模块体执行前垫片已就位。
 */
if (typeof process.getuid !== 'function') process.getuid = () => 0
if (typeof process.getgid !== 'function') process.getgid = () => 0

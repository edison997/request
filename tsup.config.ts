import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  outDir: 'dist',
  // 【新增】排除外部依赖
  // 我们不希望把 axios 或 umi-request 打包进你的库里
  // 而是让使用者通过 peerDependencies 自行安装
  external: ['axios', 'umi-request', 'antd'],

  // 【建议】生成调试映射文件，方便使用者在报错时定位到你的源码
  sourcemap: true,

  // 【建议】开启代码分割，如果是 ESM 格式，这能有效减小体积
  splitting: true,

  // 【建议】生产环境可以开启压缩，但工具库通常建议保持原样方便调试
  minify: false,

  outExtension({ format }) {
    return {
      js: format === 'esm' ? '.mjs' : '.js',
    }
  },
})

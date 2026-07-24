import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { cp, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

function copyAssets() {
    return {
        name: 'copy-assets',
        async writeBundle() {
            let entries;

            try {
                entries = await readdir('assets', { withFileTypes: true });
            } catch (error) {
                if (error.code === 'ENOENT') {
                    return;
                }

                throw error;
            }

            await mkdir('dist/assets', { recursive: true });
            await Promise.all(entries.map((entry) => cp(
                join('assets', entry.name),
                join('dist/assets', entry.name),
                { force: true, recursive: true },
            )));
        },
    };
}

export default [
    {
        input: './src/main.ts',
        output: {
            file: './dist/main.bundle.js',
            format: 'es',
            interop: 'esModule',
        },
        external: [
            'canvas',
        ],
        plugins: [
            resolve(),
            commonjs(),
            typescript(),
            copyAssets(),
        ]
    },
];

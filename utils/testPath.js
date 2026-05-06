import path from 'path';

export function testPath() {
    const relPathToResource = path.join('public', 'index.html');
    console.log('Relative path to resource:', relPathToResource);
}


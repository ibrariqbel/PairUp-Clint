const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  files.forEach(file => {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (file.endsWith('.js') && !file.endsWith('.test.js') && !file.endsWith('.config.js')) {
      const newPath = fullPath.replace(/\.js$/, '.jsx');
      
      // Read the file content
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Update imports in the file
      content = content.replace(/\.js(['"])/g, '.jsx$1');
      
      // Write the updated content to the new .jsx file
      fs.writeFileSync(newPath, content);
      
      // Remove the old .js file
      fs.unlinkSync(fullPath);
      
      console.log(`Converted ${fullPath} to ${newPath}`);
    }
  });
}

// Start processing from the src directory
processDirectory(srcDir);

console.log('Conversion complete!');

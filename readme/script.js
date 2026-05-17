const projectName =
    document.getElementById("projectName");

const projectDescription =
    document.getElementById("projectDescription");

const techStack =
    document.getElementById("techStack");

const copyBtn =
    document.getElementById("copyBtn");

const downloadBtn =
    document.getElementById("downloadBtn");

const themeBtn =
    document.getElementById("themeBtn");

const preview =
    document.getElementById("preview");

const copiedMessage =
    document.getElementById("copiedMessage");

let currentReadme = "";

function generateReadme() {

    currentReadme = `
# ${projectName.value || "My Project"}

## Description
${projectDescription.value || "Project description here."}

## Tech Stack
${techStack.value || "HTML, CSS, JavaScript"}

## Installation

\`\`\`bash
npm install
\`\`\`

## Usage

\`\`\`bash
npm start
\`\`\`

## Features

- Easy to use
- Fast setup
- Beginner Friendly

## License

MIT
`;

    preview.innerHTML =
        marked.parse(currentReadme);

}

projectName.addEventListener(
    "input",
    generateReadme
);

projectDescription.addEventListener(
    "input",
    generateReadme
);

techStack.addEventListener(
    "input",
    generateReadme
);

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(currentReadme);

    copiedMessage.textContent = "Copied!";

    setTimeout(() => {

        copiedMessage.textContent = "";

    }, 2000);

});

downloadBtn.addEventListener("click", () => {

    const blob = new Blob(
        [currentReadme],
        { type: "text/markdown" }
    );

    const link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download = "README.md";

    link.click();

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

generateReadme();
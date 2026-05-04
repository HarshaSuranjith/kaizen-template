/**
 * Yearly Migration Script — Meta Bind JS Action
 * Moves all monthly notes for the closing year from Logbook/Monthly/
 * into Logbook/Archive/Monthly/YYYY/
 *
 * Triggered by the "📦 Close Year" button in the Yearly template.
 * The Yearly note must be named YYYY (e.g. 2026).
 */
async function run(engine) {
    const app = engine.app;
    const { vault, fileManager } = app;

    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("❌ No active file found.");
        return;
    }

    const title = activeFile.basename; // e.g. "2026"
    const match = title.match(/^(\d{4})$/);
    if (!match) {
        new Notice("❌ File must be named YYYY (e.g. 2026)");
        return;
    }

    const year = match[1];

    const activeFolder = vault.getAbstractFileByPath("Logbook/Monthly");
    if (!activeFolder || !activeFolder.children) {
        new Notice("❌ Logbook/Monthly folder not found or empty.");
        return;
    }

    const destFolder = `Logbook/Archive/Monthly/${year}`;
    let moved = 0;
    let skipped = 0;

    for (const file of activeFolder.children) {
        if (!file.name.endsWith(".md")) continue;

        // File name format: YYYY-MM.md
        const mMatch = file.name.match(/^(\d{4})-(\d{2})\.md$/);
        if (!mMatch) { skipped++; continue; }

        if (mMatch[1] !== year) { skipped++; continue; }

        if (!vault.getAbstractFileByPath(destFolder)) {
            await vault.createFolder(destFolder);
        }

        const destPath = `${destFolder}/${file.name}`;
        await fileManager.renameFile(file, destPath);
        moved++;
    }

    new Notice(`✅ Year ${year} closed: ${moved} monthly notes archived, ${skipped} skipped.`);
}

/**
 * Monthly Migration Script — Meta Bind JS Action
 * Moves all weekly notes for the closing month from Logbook/Weekly/
 * into Logbook/Archive/Weekly/YYYY/
 *
 * Triggered by the "📦 Close Month" button in the Monthly template.
 * The Monthly note must be named YYYY-MM (e.g. 2026-05).
 */
async function run(engine) {
    const app = engine.app;
    const { vault, fileManager } = app;

    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("❌ No active file found.");
        return;
    }

    const title = activeFile.basename; // e.g. "2026-05"
    const match = title.match(/^(\d{4})-(\d{2})$/);
    if (!match) {
        new Notice("❌ File must be named YYYY-MM (e.g. 2026-05)");
        return;
    }

    const year = parseInt(match[1]);
    const month = parseInt(match[2]);

    const activeFolder = vault.getAbstractFileByPath("Logbook/Weekly");
    if (!activeFolder || !activeFolder.children) {
        new Notice("❌ Logbook/Weekly folder not found or empty.");
        return;
    }

    const destFolder = `Logbook/Archive/Weekly/${year}`;
    let moved = 0;
    let skipped = 0;

    for (const file of activeFolder.children) {
        if (!file.name.endsWith(".md")) continue;

        // File name format: YYYY-Www.md
        const wMatch = file.name.match(/^(\d{4})-W(\d{2})\.md$/);
        if (!wMatch) { skipped++; continue; }

        const wYear = parseInt(wMatch[1]);
        const wWeek = parseInt(wMatch[2]);

        // Get the Monday of this ISO week
        const jan4 = new Date(wYear, 0, 4);
        const jan4Day = jan4.getDay() || 7;
        const monday = new Date(jan4);
        monday.setDate(jan4.getDate() - (jan4Day - 1) + (wWeek - 1) * 7);

        // Include the week if any of its days falls in YYYY-MM
        let inMonth = false;
        for (let i = 0; i < 7; i++) {
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            if (d.getFullYear() === year && d.getMonth() + 1 === month) {
                inMonth = true;
                break;
            }
        }
        if (!inMonth) { skipped++; continue; }

        if (!vault.getAbstractFileByPath(destFolder)) {
            await vault.createFolder(destFolder);
        }

        const destPath = `${destFolder}/${file.name}`;
        await fileManager.renameFile(file, destPath);
        moved++;
    }

    new Notice(`✅ Month closed: ${moved} weekly notes archived, ${skipped} skipped.`);
}

/**
 * Weekly Migration Script — Meta Bind JS Action
 * Moves all daily notes for the active week from Logbook/Daily/
 * into Logbook/Archive/Daily/YYYY/MM/
 *
 * Triggered by the "📦 Close Week" button in the Weekly template.
 * The Weekly note must be named YYYY-Www (e.g. 2026-W19).
 */
async function run(engine) {
    const app = engine.app;
    const { vault, fileManager } = app;

    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("❌ No active file found.");
        return;
    }

    const title = activeFile.basename; // e.g. "2026-W19"
    const match = title.match(/^(\d{4})-W(\d{2})$/);
    if (!match) {
        new Notice("❌ File must be named YYYY-Www (e.g. 2026-W19)");
        return;
    }

    const year = parseInt(match[1]);
    const week = parseInt(match[2]);

    // Calculate the Monday of this ISO week
    const jan4 = new Date(year, 0, 4);
    const jan4Day = jan4.getDay() || 7;
    const monday = new Date(jan4);
    monday.setDate(jan4.getDate() - (jan4Day - 1) + (week - 1) * 7);

    // Collect the 7 dates (Mon–Sun)
    const dates = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        dates.push({ yyyy, mm, dd, name: `${yyyy}-${mm}-${dd}` });
    }

    let moved = 0;
    let skipped = 0;

    for (const { yyyy, mm, name } of dates) {
        const sourcePath = `Logbook/Daily/${name}.md`;
        const destFolder = `Logbook/Archive/Daily/${yyyy}/${mm}`;
        const destPath = `${destFolder}/${name}.md`;

        const sourceFile = vault.getAbstractFileByPath(sourcePath);
        if (!sourceFile) {
            skipped++;
            continue;
        }

        if (!vault.getAbstractFileByPath(destFolder)) {
            await vault.createFolder(destFolder);
        }

        await fileManager.renameFile(sourceFile, destPath);
        moved++;
    }

    new Notice(`✅ Week closed: ${moved} notes archived, ${skipped} days not found.`);
}

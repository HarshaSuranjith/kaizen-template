async function addTask(tp) {
    const time = await tp.system.suggester(
        ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"],
        ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"]
    );
    
    const duration = await tp.system.suggester(
        ["30 min", "1 hour", "1.5 hours", "2 hours", "3 hours"],
        [0.5, 1, 1.5, 2, 3]
    );
    
    const desc = await tp.system.prompt("Task description:");
    const type = await tp.system.suggester(["Work", "Personal"], ["W", "H"]);
    const tag = await tp.system.prompt("Tag (e.g., #work):");
    
    // Calculate end time
    const [startHour, startMin] = time.split(':').map(Number);
    const totalMinutes = startHour * 60 + startMin + (duration * 60);
    const endHour = Math.floor(totalMinutes / 60);
    const endMin = totalMinutes % 60;
    const endTime = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}`;
    
    return `- [ ] ${time} - ${endTime} | ${desc} [${type}] ⏱️ [Est:${duration}h] [Actual:] [Success:/10] ${tag}`;
}

module.exports = addTask;

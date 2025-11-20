var emotionColors = {
joy: "#FFD93B",
happy: "#FFD93B",
calm: "#6EE7F9",
peace: "#88E0D0",
love: "#FF7A9A",
sad: "#293358ff",
anger: "#FF3D3D",
fear: "#8A6AFF",
anxious: "#8A6AFF",
nostalgia: "#C18A5B",
sepia: "#C18A5B",
deep: "#354052",
void: "#354052",
surprise: "#FBD38D",
stressed: "#F97316",
excitement: "#FFB52E",
boredom: "#A0AEC0",
confidence: "#4ADE80",
determination: "#22C55E",
serenity: "#A3E8FF",
confusion: "#B794F4",
envy: "#4CAF50",
embarrassment: "#FF8DA1",
loneliness: "#4C5D7A",
relief: "#9EF7C1",
pride: "#EFB7FF",
awe: "#FFF1A8",
disgust: "#7FBF3F",
hope: "#7DD3FC",
depressed: "#2F3A4A",
hopeless: "#3B4252",
empty: "#4A4E69",
miserable: "#2D3142",
drained: "#5A6275",
grief: "#2A3B57",
melancholy: "#7A89A8",
gloom: "#2C2E3E"
};



var emotionAliases = {
joyful: 'joy',
cheerful: 'happy',
glad: 'happy',
pleased: 'happy',
content: 'calm',
peaceful: 'peace',
tranquil: 'calm',
serene: 'serenity',
relaxed: 'calm',
adore: 'love',
cherish: 'love',
miss: 'love',
upset: 'sad',
unhappy: 'sad',
blue: 'sad',
down: 'sad',
depressing: 'depressed',
furious: 'anger',
mad: 'anger',
annoyed: 'anger',
irritated: 'anger',
frustrated: 'anger',
scared: 'fear',
afraid: 'fear',
terrified: 'fear',
worried: 'anxious',
nervous: 'anxious',
panic: 'anxious',
tense: 'stressed',
overwhelmed: 'stressed',
remembered: 'nostalgia',
reminisce: 'nostalgia',
lonely: 'loneliness',
isolated: 'loneliness',
alone: 'loneliness',
tired: 'drained',
exhausted: 'drained',
weary: 'drained',
hopeful: 'hope',
optimistic: 'hope',
desperate: 'hopeless',
defeated: 'hopeless',
proud: 'pride',
accomplished: 'pride',
surprised: 'surprise',
shocked: 'surprise',
amazed: 'awe',
astonished: 'awe',
confused: 'confusion',
puzzled: 'confusion',
embarrassed: 'embarrassment',
ashamed: 'embarrassment',
jealous: 'envy',
envious: 'envy',
relieved: 'relief',
grateful: 'relief',
disgusted: 'disgust',
revolted: 'disgust',
excited: 'excitement',
thrilled: 'excitement',
bored: 'boredom',
uninterested: 'boredom',
confident: 'confidence',
assured: 'confidence',
determined: 'determination',
resolute: 'determination'
};
var emotionPhrases = [
{ regex: /\bi\s+miss\b/i, emotion: 'love', weight: 2.5 },
{ regex: /\bi\s+am\s+(sad|upset|unhappy|down|depressed|lonely|tired|angry|happy|excited|scared|worried|confused|proud|confident)\b/i, capture: true, weight: 2.5 },
{ regex: /\bi\s+feel\s+(sad|upset|unhappy|happy|joyful|angry|mad|calm|peaceful|lonely|tired|excited|scared|worried|confused|proud|relieved|bored|anxious|stressed|hopeful|hopeless|empty)\b/i, capture: true, weight: 2.5 },
{ regex: /\bi\s+feel\s+like\s+crying\b/i, emotion: 'sad', weight: 3 },
{ regex: /\bso\s+(happy|sad|angry|calm|excited|tired|lonely|stressed|scared|confused|proud|bored|anxious)\b/i, capture: true, weight: 2 },
{ regex: /\breally\s+(happy|sad|angry|calm|excited|tired|lonely|scared|proud|confused|stressed)\b/i, capture: true, weight: 2 },
{ regex: /\bvery\s+(happy|sad|angry|calm|excited|tired|lonely|scared|proud|confident|anxious|stressed)\b/i, capture: true, weight: 2 },
{ regex: /\bi\s+love\b/i, emotion: 'love', weight: 2.5 },
{ regex: /\bi\s+hate\b/i, emotion: 'anger', weight: 2.5 },
{ regex: /\bcan'?t\s+stop\s+thinking\b/i, emotion: 'nostalgia', weight: 2 },
{ regex: /\bfeeling\s+(good|great|amazing|wonderful|awful|terrible|bad|okay)\b/i, capture: true, weight: 2 }
];
var swearWords = ['fuck', 'shit', 'damn', 'hell', 'ass', 'bitch', 'crap', 'bastard', 'piss', 'dick', 'cock', 'pussy', 'asshole', 'motherfucker', 'bullshit'];
var PALETTES = {
joy: 'palette-warm',
happy: 'palette-warm',
calm: 'palette-calm',
peace: 'palette-calm',
serenity: 'palette-calm',
love: 'palette-love',
sad: 'palette-deep',
deep: 'palette-deep',
depressed: 'palette-deep',
anger: 'palette-fiery',
fear: 'palette-deep',
anxious: 'palette-deep',
stressed: 'palette-fiery',
nostalgia: 'palette-sepia',
sepia: 'palette-sepia',
loneliness: 'palette-deep',
hope: 'palette-calm',
hopeless: 'palette-deep',
drained: 'palette-pensive',
excitement: 'palette-warm',
boredom: 'palette-pensive',
confidence: 'palette-warm',
determination: 'palette-warm',
confusion: 'palette-pensive',
embarrassment: 'palette-love',
envy: 'palette-pensive',
relief: 'palette-calm',
pride: 'palette-warm',
awe: 'palette-warm',
disgust: 'palette-fiery',
surprise: 'palette-warm',
grief: 'palette-deep',
empty: 'palette-deep',
miserable: 'palette-deep',
melancholy: 'palette-deep',
gloom: 'palette-deep',
void: 'palette-deep',
rage: 'palette-rage'
};
var emotionWeights = {
joy: 1.6,
happy: 1.6,
love: 1.5,
excitement: 1.4,
hope: 1.3,
calm: 1.1,
peace: 1.1,
serenity: 1.2,
sad: 2.0,
depressed: 1.8,
grief: 1.7,
anger: 1.5,
fear: 1.4,
anxious: 1.3,
stressed: 1.3,
nostalgia: 1.2,
loneliness: 1.5,
hopeless: 1.7,
drained: 1.3,
confusion: 1.1,
embarrassment: 1.2,
pride: 1.3,
confidence: 1.3,
determination: 1.4,
relief: 1.2,
disgust: 1.3,
envy: 1.2,
awe: 1.3,
surprise: 1.2,
boredom: 1.0,
empty: 1.6,
miserable: 1.7,
melancholy: 1.5,
gloom: 1.6,
void: 1.8
};
var entries = [];
var currentPalette = 'palette-pensive';
var debounceTimer = null;
var isWriting = false;
var particles = [];
var currentPage = 'journal';
var editor = document.getElementById('editor');
var timeline = document.getElementById('timeline');
var moodText = document.getElementById('moodText');
var charCount = document.getElementById('charCount');
var notification = document.getElementById('notification');
var saveBtn = document.getElementById('saveBtn');
var clearBtn = document.getElementById('clearBtn');
var exportBtn = document.getElementById('exportBtn');
var importBtn = document.getElementById('importBtn');
var importFile = document.getElementById('importFile');
var currentDate = document.getElementById('currentDate');
var canvas = document.getElementById('particleCanvas');
var ctx = canvas.getContext('2d');
var dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
currentDate.textContent = new Date().toLocaleDateString('en-US', dateOptions);
function escapeHtml(text) {
var div = document.createElement('div');
div.textContent = text;
return div.innerHTML;
}
function loadEntries() {
var stored = localStorage.getItem('wallflower_entries_v1');
if (stored) {
try {
entries = JSON.parse(stored);
} catch (e) {
console.error('Failed to load entries', e);
entries = createSampleEntries();
saveEntries();
}
} else {
entries = createSampleEntries();
saveEntries();
}
}
function createSampleEntries() {
var now = Date.now();
return [
{
text: 'I feel so hopeful today! Everything is looking up and I am confident about the future.',
time: now - 86400000,
palette: 'palette-calm',
analysis: {
dominant: 'hope',
emotions: { hope: 2, confident: 1 },
topEmotions: ['hope', 'confidence'],
weighted: { hope: 3.9, confidence: 1.3 },
valence: 3,
isSwear: false
}
},
{
text: 'Walking by the lake. Quiet air. Peace and calm everywhere. Feeling so serene.',
time: now - 172800000,
palette: 'palette-calm',
analysis: {
dominant: 'calm',
emotions: { calm: 2, peace: 1, serene: 1 },
topEmotions: ['calm', 'peace', 'serenity'],
weighted: { calm: 2.2, peace: 1.1, serenity: 1.2 },
valence: 3,
isSwear: false
}
},
{
text: 'Thinking about the past and smiling sadly. I miss those days. Nostalgia hits hard.',
time: now - 259200000,
palette: 'palette-sepia',
analysis: {
dominant: 'nostalgia',
emotions: { nostalgia: 2, sad: 1, love: 1 },
topEmotions: ['nostalgia', 'love', 'sad'],
weighted: { nostalgia: 2.4, love: 3.75, sad: 1.4 },
valence: -1,
isSwear: false
}
},
{
text: 'So angry today. Everything went wrong and I am furious. This is terrible.',
time: now - 345600000,
palette: 'palette-fiery',
analysis: {
dominant: 'anger',
emotions: { anger: 2, furious: 1 },
topEmotions: ['anger'],
weighted: { anger: 4.5 },
valence: -3,
isSwear: false
}
},
{
text: 'Feeling so tired and drained. Lonely and empty inside. Just exhausted.',
time: now - 432000000,
palette: 'palette-deep',
analysis: {
dominant: 'drained',
emotions: { tired: 2, lonely: 1, empty: 1 },
topEmotions: ['drained', 'loneliness', 'empty'],
weighted: { drained: 2.6, loneliness: 1.5, empty: 1.6 },
valence: -3,
isSwear: false
}
}
];
}
function saveEntries() {
try {
localStorage.setItem('wallflower_entries_v1', JSON.stringify(entries));
} catch (e) {
console.error('Failed to save entries', e);
}
}
window.__wf_addEntry = function(text, timestamp) {
var analysis = analyzeText(text);
var entry = {
text: text,
time: timestamp || Date.now(),
palette: analysis.palette,
analysis: analysis
};
entries.unshift(entry);
saveEntries();
renderTimeline();
if (window.renderCalendar) window.renderCalendar();
updateInsights();
};
function analyzeText(text) {
if (!text.trim()) {
return {
dominant: 'calm',
palette: 'palette-pensive',
emotions: {},
topEmotions: [],
weighted: {},
valence: 0,
isSwear: false
};
}
var lowerText = text.toLowerCase();
var tokens = lowerText.match(/\b\w+\b/g) || [];
var emotionCounts = {};
var weighted = {};
var valence = 0;
var isSwear = false;

swearWords.forEach(function(swear) {
    var regex = new RegExp('\\b' + swear + '\\b', 'i');
    if (regex.test(text)) {
        isSwear = true;
    }
});

tokens.forEach(function(token) {
    if (emotionColors[token]) {
        emotionCounts[token] = (emotionCounts[token] || 0) + 1;
        var weight = emotionWeights[token] || 1.0;
        weighted[token] = (weighted[token] || 0) + weight;

        if (token === 'happy' || token === 'joy' || token === 'love' || token === 'excitement' || token === 'hope' || token === 'calm' || token === 'peace' || token === 'confidence' || token === 'pride' || token === 'relief' || token === 'serenity' || token === 'determination') {
            valence += 1;
        } else if (token === 'sad' || token === 'depressed' || token === 'anger' || token === 'grief' || token === 'fear' || token === 'anxious' || token === 'loneliness' || token === 'hopeless' || token === 'empty' || token === 'miserable' || token === 'gloom' || token === 'void' || token === 'melancholy') {
            valence -= 1;
        }
    }

    if (emotionAliases[token]) {
        var mapped = emotionAliases[token];
        emotionCounts[mapped] = (emotionCounts[mapped] || 0) + 1;
        var weight = emotionWeights[mapped] || 1.0;
        weighted[mapped] = (weighted[mapped] || 0) + weight;

        if (mapped === 'happy' || mapped === 'joy' || mapped === 'love' || mapped === 'excitement' || mapped === 'hope' || mapped === 'calm' || mapped === 'peace' || mapped === 'confidence' || mapped === 'pride' || mapped === 'relief' || mapped === 'serenity' || mapped === 'determination') {
            valence += 1;
        } else if (mapped === 'sad' || mapped === 'depressed' || mapped === 'anger' || mapped === 'grief' || mapped === 'fear' || mapped === 'anxious' || mapped === 'loneliness' || mapped === 'hopeless' || mapped === 'empty' || mapped === 'miserable' || mapped === 'gloom' || mapped === 'void' || mapped === 'melancholy' || mapped === 'drained') {
            valence -= 1;
        }
    }
});

emotionPhrases.forEach(function(phrase) {
    var match = lowerText.match(phrase.regex);
    if (match) {
        var emotion = phrase.emotion;
        if (phrase.capture && match[1]) {
            var captured = match[1].toLowerCase();
            emotion = emotionAliases[captured] || captured;
        }
        if (emotion && emotionColors[emotion]) {
            var phraseWeight = phrase.weight || 2;
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + phraseWeight;
            var baseWeight = (emotionWeights[emotion] || 1.0) * phraseWeight;
            weighted[emotion] = (weighted[emotion] || 0) + baseWeight;

            if (emotion === 'happy' || emotion === 'joy' || emotion === 'love' || emotion === 'excitement' || emotion === 'hope' || emotion === 'calm' || emotion === 'peace' || emotion === 'confidence' || emotion === 'pride' || emotion === 'relief' || emotion === 'serenity' || emotion === 'determination') {
                valence += phraseWeight;
            } else if (emotion === 'sad' || emotion === 'depressed' || emotion === 'anger' || emotion === 'grief' || emotion === 'fear' || emotion === 'anxious' || emotion === 'loneliness' || emotion === 'hopeless' || emotion === 'empty' || emotion === 'miserable' || emotion === 'drained') {
                valence -= phraseWeight;
            }
        }
    }
});

var negations = ['not', 'never', 'no', 'dont', 'cannot', 'cant', 'wont', 'isnt', 'arent', 'wasnt', 'werent'];
for (var i = 0; i < tokens.length - 1; i++) {
    if (negations.indexOf(tokens[i]) !== -1) {
        var nextToken = tokens[i + 1];
        if (emotionColors[nextToken] || emotionAliases[nextToken]) {
            var targetEmotion = emotionAliases[nextToken] || nextToken;
            if (emotionCounts[targetEmotion]) {
                emotionCounts[targetEmotion] = Math.max(0, emotionCounts[targetEmotion] - 2);
                if (emotionCounts[targetEmotion] === 0) {
                    delete emotionCounts[targetEmotion];
                    delete weighted[targetEmotion];
                } else {
                    weighted[targetEmotion] = Math.max(0, (weighted[targetEmotion] || 0) - (emotionWeights[targetEmotion] || 1.0) * 1.5);
                }
            }
        }
    }
}

var sortedEmotions = Object.keys(weighted).sort(function(a, b) {
    if (weighted[b] !== weighted[a]) {
        return weighted[b] - weighted[a];
    }
    return (emotionCounts[b] || 0) - (emotionCounts[a] || 0);
});

var topEmotions = sortedEmotions.slice(0, 3);
var dominant = sortedEmotions[0] || 'calm';

var palette = 'palette-pensive';
if (isSwear) {
    palette = 'palette-rage';
} else {
    palette = PALETTES[dominant] || 'palette-pensive';
}

return {
    dominant: dominant,
    palette: palette,
    emotions: emotionCounts,
    topEmotions: topEmotions,
    weighted: weighted,
    valence: valence,
    isSwear: isSwear
};
}
function updateTheme(palette) {
if (currentPalette === palette) return;
currentPalette = palette;
document.body.className = palette + (isWriting ? ' writing-mode' : '');
var displayName = palette.replace('palette-', '');
moodText.textContent = displayName.charAt(0).toUpperCase() + displayName.slice(1);

initParticles();
}
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
function hexToRgba(hex, alpha) {
if (!hex || hex.length < 7) return 'rgba(100,100,100,' + alpha + ')';
var r = parseInt(hex.slice(1, 3), 16);
var g = parseInt(hex.slice(3, 5), 16);
var b = parseInt(hex.slice(5, 7), 16);
return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
}
function initParticles() {
particles = [];
for (var i = 0; i < 50; i++) {
particles.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height,
vx: (Math.random() - 0.5) * 0.8,
vy: (Math.random() - 0.5) * 0.8,
size: Math.random() * 5 + 1,
opacity: Math.random() * 0.4 + 0.2
});
}
}
function animateParticles() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
var style = getComputedStyle(document.body);
var accent = style.getPropertyValue('--accent').trim();
particles.forEach(function(p) {
    var rgba = hexToRgba(accent, p.opacity);
    ctx.fillStyle = rgba;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
});

requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();
window.addEventListener('resize', function() {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
initParticles();
});
editor.addEventListener('input', function(e) {
var text = e.target.value;
charCount.textContent = text.length;
if (text.length > 0 && !isWriting) {
    isWriting = true;
    document.body.classList.add('writing-mode');
} else if (text.length === 0 && isWriting) {
    isWriting = false;
    document.body.classList.remove('writing-mode');
}

clearTimeout(debounceTimer);
debounceTimer = setTimeout(function() {
    var analysis = analyzeText(text);
    updateTheme(analysis.palette);
}, 400);
});
function saveEntry() {
var text = editor.value.trim();
if (!text) return;
var analysis = analyzeText(text);
entries.unshift({
    text: text,
    time: Date.now(),
    palette: analysis.palette,
    analysis: analysis
});

editor.value = '';
charCount.textContent = '0';

isWriting = false;
document.body.classList.remove('writing-mode');

saveEntries();
renderTimeline();
if (window.renderCalendar) window.renderCalendar();
updateInsights();
showNotification('Entry saved!');

setTimeout(function() {
    updateTheme('palette-pensive');
}, 500);
}
function renderTimeline() {
timeline.innerHTML = entries.map(function(entry, index) {
var dateOpts = { month: 'short', day: 'numeric', year: 'numeric' };
var date = new Date(entry.time).toLocaleDateString('en-US', dateOpts);
var emotionDotsHtml = '';
    if (entry.analysis && entry.analysis.topEmotions) {
        emotionDotsHtml = '<div class="emotion-dots">';
        entry.analysis.topEmotions.slice(0, 3).forEach(function(emotion) {
            var color = emotionColors[emotion] || '#999';
            emotionDotsHtml += '<div class="emotion-dot" style="background:' + color + '" title="' + emotion + '"></div>';
        });
        emotionDotsHtml += '</div>';
    }

    var emotionLabel = '';
    if (entry.analysis && entry.analysis.dominant) {
        emotionLabel = '<div class="emotion-label">Feeling: ' + entry.analysis.dominant + '</div>';
    }

    var swearChip = '';
    if (entry.analysis && entry.analysis.isSwear) {
        swearChip = '<div class="swear-chip">Strong language</div>';
    }

    return '<div class="timeline-entry" data-index="' + index + '" tabindex="0"><div class="entry-date">' + date + '</div><div class="entry-text">' + escapeHtml(entry.text) + '</div>' + emotionDotsHtml + emotionLabel + swearChip + '</div>';
}).join('');

var entryElements = document.querySelectorAll('.timeline-entry');
entryElements.forEach(function(el, index) {
    el.addEventListener('click', function() {
        loadEntry(index);
    });
    el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            loadEntry(index);
        }
    });
});
}
function loadEntry(index) {
var entry = entries[index];
if (entry) {
editor.value = entry.text;
charCount.textContent = entry.text.length;
updateTheme(entry.palette);
editor.focus();
}
}
function updateInsights() {
var totalWeighted = {};
var thisMonth = new Date().getMonth();
var thisYear = new Date().getFullYear();
var monthEntries = 0;
var weeklyMoodCounts = {};
entries.forEach(function(entry) {
    var entryDate = new Date(entry.time);
    if (entryDate.getMonth() === thisMonth && entryDate.getFullYear() === thisYear) {
        monthEntries++;
    }

    var dayOfWeek = entryDate.getDay();
    var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var dayName = dayNames[dayOfWeek];
    
    if (entry.analysis && entry.analysis.dominant) {
        if (!weeklyMoodCounts[dayName]) {
            weeklyMoodCounts[dayName] = {};
        }
        var mood = entry.analysis.dominant;
        weeklyMoodCounts[dayName][mood] = (weeklyMoodCounts[dayName][mood] || 0) + 1;
    }

    if (entry.analysis && entry.analysis.weighted) {
        Object.keys(entry.analysis.weighted).forEach(function(emotion) {
            totalWeighted[emotion] = (totalWeighted[emotion] || 0) + entry.analysis.weighted[emotion];
        });
    }
});

var topEmotion = Object.keys(totalWeighted).sort(function(a, b) {
    return totalWeighted[b] - totalWeighted[a];
})[0] || '-';

document.getElementById('topEmotion').textContent = topEmotion.charAt(0).toUpperCase() + topEmotion.slice(1);
document.getElementById('monthCount').textContent = monthEntries;

var sortedDates = entries.map(function(e) {
    return new Date(e.time).setHours(0, 0, 0, 0);
}).sort(function(a, b) { return b - a; });

var uniqueDates = [];
sortedDates.forEach(function(d) {
    if (uniqueDates.indexOf(d) === -1) uniqueDates.push(d);
});

var streak = 0;
var today = new Date().setHours(0, 0, 0, 0);

for (var i = 0; i < uniqueDates.length; i++) {
    var expectedDate = today - (streak * 86400000);
    if (uniqueDates[i] === expectedDate) {
        streak++;
    } else {
        break;
    }
}

document.getElementById('streak').textContent = streak;
document.getElementById('streakDays').textContent = streak === 1 ? 'day' : 'days';

var recentEntries = entries.slice(0, 7);
if (recentEntries.length >= 2) {
    var valences = recentEntries.map(function(e) {
        return e.analysis && e.analysis.valence !== undefined ? e.analysis.valence : 0;
});
var firstHalf = valences.slice(0, Math.floor(valences.length / 2));
var secondHalf = valences.slice(Math.floor(valences.length / 2));
var avgFirst = firstHalf.reduce(function(a, b) { return a + b; }, 0) / firstHalf.length;
var avgSecond = secondHalf.reduce(function(a, b) { return a + b; }, 0) / secondHalf.length;
    var trend = '→';
    if (avgSecond > avgFirst + 0.5) trend = '↑';
    else if (avgSecond < avgFirst - 0.5) trend = '↓';

    document.getElementById('sentimentTrend').textContent = trend;
} else {
    document.getElementById('sentimentTrend').textContent = '→';
}

var totalIntensity = 0;
var intensityCount = 0;
entries.forEach(function(entry) {
    if (entry.analysis && entry.analysis.weighted) {
        var entryIntensity = 0;
        Object.keys(entry.analysis.weighted).forEach(function(emotion) {
            entryIntensity += Math.abs(entry.analysis.weighted[emotion]);
        });
        totalIntensity += entryIntensity;
        intensityCount++;
    }
});
var avgIntensity = intensityCount > 0 ? (totalIntensity / intensityCount).toFixed(1) : 0;
document.getElementById('avgIntensity').textContent = avgIntensity;

var weekAgo = Date.now() - (7 * 86400000);
var weekEmotions = {};
entries.forEach(function(entry) {
    if (entry.time >= weekAgo && entry.analysis && entry.analysis.weighted) {
        Object.keys(entry.analysis.weighted).forEach(function(emotion) {
            weekEmotions[emotion] = (weekEmotions[emotion] || 0) + entry.analysis.weighted[emotion];
        });
    }
});
var weekTop = Object.keys(weekEmotions).sort(function(a, b) {
    return weekEmotions[b] - weekEmotions[a];
})[0] || '-';
document.getElementById('weekEmotion').textContent = weekTop.charAt(0).toUpperCase() + weekTop.slice(1);

var distHtml = '';
var sortedEmotions = Object.keys(totalWeighted).sort(function(a, b) {
    return totalWeighted[b] - totalWeighted[a];
});
var totalSum = Object.values(totalWeighted).reduce(function(a, b) { return a + b; }, 0);

sortedEmotions.slice(0, 8).forEach(function(emotion) {
    var percentage = totalSum > 0 ? ((totalWeighted[emotion] / totalSum) * 100).toFixed(1) : 0;
    var color = emotionColors[emotion] || '#999';
    distHtml += '<div class="insight-distribution-item"><div class="insight-emotion-name"><div class="insight-emotion-dot" style="background:' + color + '"></div><span>' + emotion.charAt(0).toUpperCase() + emotion.slice(1) + '</span></div><span><strong>' + percentage + '%</strong></span></div>';
});
document.getElementById('emotionDist').innerHTML = distHtml || '<div style="opacity:0.5; text-align: center; padding: 1rem;">No data yet</div>';

var weeklyPatternHtml = '';
var dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
dayNames.forEach(function(day) {
    if (weeklyMoodCounts[day]) {
        var dayMoods = Object.keys(weeklyMoodCounts[day]).sort(function(a, b) {
            return weeklyMoodCounts[day][b] - weeklyMoodCounts[day][a];
        });
        if (dayMoods.length > 0) {
            var topMood = dayMoods[0];
            weeklyPatternHtml += '<div style="margin: 0.5rem 0; opacity: 0.8;"><strong>' + day + ':</strong> ' + topMood + '</div>';
        }
    }
});

if (document.getElementById('weeklyPattern')) {
    document.getElementById('weeklyPattern').innerHTML = weeklyPatternHtml || '<div style="opacity:0.5;">Not enough data yet</div>';
}
}
function showNotification(message) {
notification.textContent = message || 'Entry saved!';
notification.classList.add('show');
setTimeout(function() {
notification.classList.remove('show');
}, 2500);
}
function exportData() {
var dataStr = JSON.stringify(entries, null, 2);
var dataBlob = new Blob([dataStr], { type: 'application/json' });
var url = URL.createObjectURL(dataBlob);
var link = document.createElement('a');
link.href = url;
link.download = 'wallflower-export-' + Date.now() + '.json';
link.click();
URL.revokeObjectURL(url);
showNotification('Exported successfully!');
}
function importData() {
importFile.click();
}
importFile.addEventListener('change', function(e) {
var file = e.target.files[0];
if (!file) return;
var reader = new FileReader();
reader.onload = function(event) {
    try {
        var imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
            entries = imported;
            saveEntries();
            renderTimeline();
            if (window.renderCalendar) window.renderCalendar();
            updateInsights();
            showNotification('Import successful!');
        } else {
            showNotification('Invalid file format!');
        }
    } catch (err) {
        console.error('Import error:', err);
        showNotification('Import failed!');
    }
    importFile.value = '';
};
reader.readAsText(file);
});
saveBtn.addEventListener('click', saveEntry);
clearBtn.addEventListener('click', function() {
if (editor.value && !confirm('Clear current text?')) return;
editor.value = '';
charCount.textContent = '0';
isWriting = false;
document.body.classList.remove('writing-mode');
updateTheme('palette-pensive');
});
exportBtn.addEventListener('click', exportData);
importBtn.addEventListener('click', importData);
document.addEventListener('keydown', function(e) {
if ((e.metaKey || e.ctrlKey) && e.key === 's') {
e.preventDefault();
saveEntry();
}
if (e.key === '/' && document.activeElement !== editor) {
e.preventDefault();
editor.focus();
}
});
var navTabs = document.querySelectorAll('.nav-tab');
navTabs.forEach(function(tab) {
tab.addEventListener('click', function() {
var page = this.getAttribute('data-page');
currentPage = page;
    navTabs.forEach(function(t) { t.classList.remove('active'); });
    this.classList.add('active');

    var pages = document.querySelectorAll('.page-view');
    pages.forEach(function(p) { p.classList.remove('active'); });

    if (page === 'journal') {
        document.getElementById('journalPage').classList.add('active');
    } else if (page === 'calendar') {
        document.getElementById('calendarPage').classList.add('active');
        if (window.renderCalendar) window.renderCalendar();
    } else if (page === 'insights') {
        document.getElementById('insightsPage').classList.add('active');
        updateInsights();
    }
});
});
loadEntries();
renderTimeline();
updateInsights();
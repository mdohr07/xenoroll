(function () {
    // ── Load data
    async function loadData() {
        const res = await fetch('/assets/data/items.json');
        return res.json();
    }

    // ── Random rarity pick
    function pickRarity(rarities) {
        const total = rarities.reduce((sum, rarity) => sum + rarity.weight, 0);
        let roll = Math.random() * total;

        for (const rarity of rarities) {
            roll -= rarity.weight;

            if (roll <= 0) return rarity.name;
        }
        return rarities[rarities.length - 1].name;
    }

    // ── Random array element
    function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    // ── Generate one item
    function generateItem(data) {
        const type      = pick(data.types);
        const rarity    = pickRarity(data.rarity);
        console.log("ℹ️", type, rarity, data.names[type]);
        const name      = pick(data.names[type][rarity]);
        return { name, type, rarity };
    }

    // ── Rarity colour class
    function rarityClass(rarity) {
        return {
            'Common':    'rarity-common',
            'Uncommon':  'rarity-uncommon',
            'Rare':      'rarity-rare',
            'Legendary': 'rarity-legendary',
        }[rarity] || '';
    }

    // ── Render result
    function render(item) {
        const output = document.getElementById('item-output');
        const name   = document.getElementById('item-name');
        const type   = document.getElementById('item-type');
        const rarity = document.getElementById('item-rarity');

        name.textContent    = item.name;
        type.textContent    = item.type;
        rarity.textContent  = item.rarity;

        // reset rarity classes
        output.classList.remove('flash');
        void output.offsetWidth; // reflow trick
        output.classList.add('flash');
    }

    // ── Init
    async function init() {
        const data      = await loadData();
        const btn       = document.getElementById('btn-roll');
        const output    = document.getElementById('item-output');

        // initial roll on page load
        render(generateItem(data));

        // keyboard shortcut: spacebar
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                if (document.activeElement === document.body || document.activeElement === btn) {
                    e.preventDefault();
                    render(generateItem(data));
                }
            }
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
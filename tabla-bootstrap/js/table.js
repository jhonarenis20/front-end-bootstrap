const elements=[
    {num:'1', Symbol:'H', name:'Hidrogeno', mass:'1.0079', type:'nonmetals', row:'1', column:'1'},
    {num:'2', Symbol:'He', name:'Helio', mass:'4.00.2602', type:'noble-gas', row:'1', column:'18'},
    {num:'3', Symbol:'Li', name:'Litio', mass:'6.941', type:'alkaline', row:'2', column:'1'},
    {num:'4', Symbol:'Be', name:'Berilio', mass:'9.012182', type:'alkaline-earth', row:'2', column:'2'},
    {num:'5', Symbol:'B', name:'Boro', mass:'10.811', type:'metalloids', row:'2', column:'13'},
    {num:'6', Symbol:'C', name:'Carbono', mass:'12.011', type:'nonmetals', row:'2', column:'14'},
    {num:'7', Symbol:'N', name:'Nitrogeno', mass:'14.00674', type:'nonmetals', row:'2', column:'15'},
    {num:'8', Symbol:'O', name:'Oxigeno', mass:'15.9994', type:'nonmetals', row:'2', column:'16'},
    {num:'9', Symbol:'F', name:'Fluor', mass:'18.9984032', type:'halogens', row:'2', column:'17'},
    {num:'10', Symbol:'Ne', name:'Neon', mass:'20.1797', type:'noble-gas', row:'2', column:'18'},
    {num:'11', Symbol:'Na', name:'Sodio', mass:'22.989768', type:'alkaline', row:'3', column:'1'},
    {num:'12', Symbol:'Mg', name:'Magnesio', mass:'24.3050', type:'alkaline-earth', row:'3', column:'2'},
    {num:'13', Symbol:'Al', name:'Aluminio', mass:'26.981539', type:'others', row:'3', column:'13'},
    {num:'14', Symbol:'Si', name:'Silicio', mass:'26.0855', type:'metalloids', row:'3', column:'14'},
    {num:'15', Symbol:'P', name:'Fosforo', mass:'30.973762', type:'nonmetals', row:'3', column:'15'},
    {num:'16', Symbol:'S', name:'Azufre', mass:'32.066', type:'nonmetals', row:'3', column:'16'},
    {num:'17', Symbol:'Cl', name:'Cloro', mass:'35.4527', type:'halogens', row:'3', column:'17'},
    {num:'18', Symbol:'Ar', name:'Argon', mass:'39.948', type:'noble-gas', row:'3', column:'18'},
    {num:'19', Symbol:'K', name:'Potasio', mass:'39.0983', type:'alkaline', row:'4', column:'1'},
    {num:'20', Symbol:'Ca', name:'Calcio', mass:'40.078', type:'alkaline-earth', row:'4', column:'2'},
    {num:'21', Symbol:'Sc', name:'Escandio', mass:'44.955910', type:'transition', row:'4', column:'3'},
    {num:'22', Symbol:'Ti', name:'Titanio', mass:'47.88', type:'transition', row:'4', column:'4'},
    {num:'23', Symbol:'V', name:'Vanadio', mass:'50.9415', type:'transition', row:'4', column:'5'},
    {num:'24', Symbol:'Cr', name:'Cromo', mass:'51.9961', type:'transition', row:'4', column:'6'},
    {num:'25', Symbol:'Mn', name:'Manganeso', mass:'54.93805', type:'transition', row:'4', column:'7'},
    {num:'26', Symbol:'Fe', name:'Hierro', mass:'55.847', type:'transition', row:'4', column:'8'},
    {num:'27', Symbol:'Co', name:'Cobalto', mass:'58.93320', type:'transition', row:'4', column:'9'},
    {num:'28', Symbol:'Ni', name:'Niquel', mass:'58.6934', type:'transition', row:'4', column:'10'},
    {num:'29', Symbol:'Cu', name:'Cobre', mass:'63.546', type:'transition', row:'4', column:'11'},
    {num:'30', Symbol:'Zn', name:'Zinc', mass:'65.39', type:'transition', row:'4', column:'12'},
    {num:'31', Symbol:'Ga', name:'Galio', mass:'69.723', type:'others', row:'4', column:'13'},
    {num:'32', Symbol:'Ge', name:'Germanio', mass:'72.61', type:'metalloids', row:'4', column:'14'},
    {num:'33', Symbol:'As', name:'Arsenico', mass:'74.92159', type:'metalloids', row:'4', column:'15'},
    {num:'34', Symbol:'Se', name:'Selenio', mass:'78.96', type:'nonmetals', row:'4', column:'16'},
    {num:'35', Symbol:'Br', name:'Bromo', mass:'79.904', type:'halogens', row:'4', column:'17'},
    {num:'36', Symbol:'Kr', name:'Krypton', mass:'83.80', type:'noble-gas', row:'4', column:'18'},
    {num:'37', Symbol:'Rb', name:'Rubidio', mass:'85.4678', type:'alkaline', row:'5', column:'1'},
    {num:'38', Symbol:'Sr', name:'Estroncio', mass:'87.62', type:'alkaline-earth', row:'5', column:'2'},
    {num:'39', Symbol:'Y', name:'Itrio', mass:'88.90585', type:'transition', row:'5', column:'3'},
    {num:'40', Symbol:'Zr', name:'Zirconio', mass:'91.224', type:'transition', row:'5', column:'4'},
    {num:'41', Symbol:'Nb', name:'Niobio', mass:'92.90638', type:'transition', row:'5', column:'5'},
    {num:'42', Symbol:'Mo', name:'Molibdeno', mass:'95.94', type:'transition', row:'5', column:'6'},
    {num:'43', Symbol:'Tc', name:'Tecnecio', mass:'97.9072', type:'transition', row:'5', column:'7'},
    {num:'44', Symbol:'Ru', name:'Rutenio', mass:'101.07', type:'transition', row:'5', column:'8'},
    {num:'45', Symbol:'Rh', name:'Rodio', mass:'102.90550', type:'transition', row:'5', column:'9'},
    {num:'46', Symbol:'Pd', name:'Paladio', mass:'106.42', type:'transition', row:'5', column:'10'},
    {num:'47', Symbol:'Ag', name:'Plata', mass:'107.8682', type:'transition', row:'5', column:'11'},
    {num:'48', Symbol:'Cd', name:'Cadmio', mass:'112.411', type:'transition', row:'5', column:'12'},
    {num:'49', Symbol:'In', name:'indio', mass:'114.818', type:'others', row:'5', column:'13'},
    {num:'50', Symbol:'Sn', name:'Estaño', mass:'118.710', type:'others', row:'5', column:'14'},
    {num:'51', Symbol:'Sb', name:'Antimonio', mass:'121.757', type:'metalloids', row:'5', column:'15'},
    {num:'52', Symbol:'Te', name:'Telurio', mass:'127.60', type:'metalloids', row:'5', column:'16'},
    {num:'53', Symbol:'I', name:'Yodo', mass:'126.90447', type:'halogens', row:'5', column:'17'},
    {num:'54', Symbol:'Xe', name:'Xenon', mass:'131.29', type:'noble-gas', row:'5', column:'18'},
    {num:'55', Symbol:'Cs', name:'Cesio', mass:'132.90543', type:'alkaline', row:'6', column:'1'},
    {num:'56', Symbol:'Ba', name:'Bario', mass:'137.327', type:'alkaline-earth', row:'6', column:'2'},
    {num:'57', Symbol:'La', name:'Lantano', mass:'138.9055', type:'lanthanides', row:'6', column:'3'},
    {num:'58', Symbol:'Ce', name:'Cerio', mass:'140.115', type:'lanthanides', row:'8', column:'5'},
    {num:'59', Symbol:'Pr', name:'Praseodimio', mass:'140.90765', type:'lanthanides', row:'8', column:'6'},
    {num:'60', Symbol:'Nd', name:'Neodimio', mass:'144.24', type:'lanthanides', row:'8', column:'7'},
    {num:'61', Symbol:'Pm', name:'Prometio', mass:'144.9127', type:'lanthanides', row:'8', column:'8'},
    {num:'62', Symbol:'Sm', name:'Samario', mass:'150.36', type:'lanthanides', row:'8', column:'9'},
    {num:'63', Symbol:'Eu', name:'Europio', mass:'151.965', type:'lanthanides', row:'8', column:'10'},
    {num:'64', Symbol:'Gd', name:'Gadolinio', mass:'157.25', type:'lanthanides', row:'8', column:'11'},
    {num:'65', Symbol:'Tb', name:'Terbio', mass:'158.92534', type:'lanthanides', row:'8', column:'12'},
    {num:'66', Symbol:'Dy', name:'Disprosio', mass:'162.50', type:'lanthanides', row:'8', column:'13'},
    {num:'67', Symbol:'Ho', name:'Holmio', mass:'164.93032', type:'lanthanides', row:'8', column:'14'},
    {num:'68', Symbol:'Er', name:'Erbio', mass:'167.26', type:'lanthanides', row:'8', column:'15'},
    {num:'69', Symbol:'Tm', name:'Tulio', mass:'168.93421', type:'lanthanides', row:'8', column:'16'},
    {num:'70', Symbol:'Yb', name:'Iterbio', mass:'173.04', type:'lanthanides', row:'8', column:'17'},
    {num:'71', Symbol:'Lu', name:'Lutecio', mass:'174.967', type:'lanthanides', row:'8', column:'18'},
    {num:'72', Symbol:'Hf', name:'Hafnio', mass:'178.49', type:'transition', row:'6', column:'4'},
    {num:'73', Symbol:'Ta', name:'Tantalo', mass:'180.9479', type:'transition', row:'6', column:'5'},
    {num:'74', Symbol:'W', name:'Tungsteno', mass:'186.07', type:'transition', row:'6', column:'6'},
    {num:'75', Symbol:'Re', name:'Renio', mass:'186.07', type:'transition', row:'6', column:'7'},
    {num:'76', Symbol:'Os', name:'Osmio', mass:'190.23', type:'transition', row:'6', column:'8'},
    {num:'77', Symbol:'Ir', name:'Iridio', mass:'192.22', type:'transition', row:'6', column:'9'},
    {num:'78', Symbol:'Pt', name:'Platinio', mass:'195.08', type:'transition', row:'6', column:'10'},
    {num:'79', Symbol:'Au', name:'Oro', mass:'196.96654', type:'transition', row:'6', column:'11'},
    {num:'80', Symbol:'Hg', name:'Mercurio', mass:'200.59', type:'transition', row:'6', column:'12'},
    {num:'81', Symbol:'Ti', name:'Talio', mass:'204.3833', type:'others', row:'6', column:'13'},
    {num:'82', Symbol:'Pb', name:'PLomo', mass:'207.2', type:'others', row:'6', column:'14'},
    {num:'83', Symbol:'Bi', name:'Bismuto', mass:'208.98037', type:'others', row:'6', column:'15'},
    {num:'84', Symbol:'Po', name:'Polonio', mass:'208.9824', type:'metalloids', row:'6', column:'16'},
    {num:'85', Symbol:'At', name:'Astato', mass:'209.9871', type:'halogens', row:'6', column:'17'},
    {num:'86', Symbol:'Rn', name:'Radón', mass:'222.0176', type:'noble-gas', row:'6', column:'18'},
    {num:'87', Symbol:'Fr', name:'Francio', mass:'223', type:'alkaline', row:'7', column:'1'},
    {num:'88', Symbol:'Ra', name:'Radio', mass:'226.0254', type:'alkaline-earth', row:'7', column:'2'},
    {num:'89', Symbol:'Ac', name:'Actinio', mass:'267', type:'actinides', row:'7', column:'3'},
    {num:'90', Symbol:'Th', name:'Torio', mass:'232.0831', type:'actinides', row:'9', column:'5'},
    {num:'91', Symbol:'Pa', name:'Protactinio', mass:'231.03588', type:'actinides', row:'9', column:'6'},
    {num:'92', Symbol:'U', name:'Uranio', mass:'238.0289', type:'actinides', row:'9', column:'7'},
    {num:'93', Symbol:'Np', name:'Neptunio', mass:'237.0482', type:'actinides', row:'9', column:'8'},
    {num:'94', Symbol:'Pu', name:'Plutanio', mass:'244.0642', type:'actinides', row:'9', column:'9'},
    {num:'95', Symbol:'Am', name:'Americio', mass:'243.0614', type:'actinides', row:'9', column:'10'},
    {num:'96', Symbol:'Cm', name:'Curio', mass:'247.0703', type:'actinides', row:'9', column:'11'},
    {num:'97', Symbol:'Bk', name:'Berkelio', mass:'247.0703', type:'actinides', row:'9', column:'12'},
    {num:'98', Symbol:'Cf', name:'Californio', mass:'251.0796', type:'actinides', row:'9', column:'13'},
    {num:'99', Symbol:'Es', name:'Einstenio', mass:'252.083', type:'actinides', row:'9', column:'14'},
    {num:'100', Symbol:'Fm', name:'Fermio', mass:'257.0951', type:'actinides', row:'9', column:'15'},
    {num:'101', Symbol:'Md', name:'Medelevio', mass:'258.10', type:'actinides', row:'9', column:'16'},
    {num:'102', Symbol:'No', name:'Nobelio', mass:'259.1009', type:'actinides', row:'9', column:'17'},
    {num:'103', Symbol:'Lr', name:'Lawrencio', mass:'262.11', type:'actinides', row:'9', column:'18'},
    {num:'104', Symbol:'Rf', name:'Rutherfordio', mass:'267', type:'transition', row:'7', column:'4'},
    {num:'105', Symbol:'Db', name:'Daubnio', mass:'268', type:'transition', row:'7', column:'5'},
    {num:'106', Symbol:'Sg', name:'Seaborgio', mass:'271', type:'transition', row:'7', column:'6'},
    {num:'107', Symbol:'Bh', name:'Bohrio', mass:'272', type:'transition', row:'7', column:'7'},
    {num:'108', Symbol:'Hs', name:'Hasio', mass:'270', type:'transition', row:'7', column:'8'},
    {num:'109', Symbol:'Mt', name:'Meitnerio', mass:'276', type:'transition', row:'7', column:'9'},
    {num:'110', Symbol:'Ds', name:'Darmstadtio', mass:'281', type:'transition', row:'7', column:'10'},
    {num:'111', Symbol:'Rg', name:'Roentgenio', mass:'280', type:'transition', row:'7', column:'11'},
    {num:'112', Symbol:'Cn', name:'Copernico', mass:'285', type:'transition', row:'7', column:'12'},
    {num:'113', Symbol:'Uut', name:'Ununtrio', mass:'284', type:'others', row:'7', column:'13'},
    {num:'114', Symbol:'Fl', name:'Ununquadio', mass:'289', type:'others', row:'7', column:'14'},
    {num:'115', Symbol:'Uup', name:'Ununpentio', mass:'288', type:'others', row:'7', column:'15'},
    {num:'116', Symbol:'Lv', name:'Ununhexio', mass:'293', type:'others', row:'7', column:'16'},
    {num:'117', Symbol:'Uus', name:'Ununsptio', mass:'294', type:'halogens', row:'7', column:'17'},
    {num:'118', Symbol:'Uuo', name:'Ununoctio', mass:'294', type:'noble-gas', row:'7', column:'18'},
    {num:'119', Symbol:'Uue', name:'Ununennio', mass:'--', type:'alkaline', row:'8', column:'1'},
    {num:'120', Symbol:'Ubn', name:'Unbinilio', mass:'--', type:'alkaline-earth', row:'8', column:'2'},
    {num:'121', Symbol:'Ubu', name:'Unbiunio', mass:'--', type:'actinides', row:'8', column:'3'},
];

        const table = document.getElementById('periodicTable');
        const modal = new bootstrap.Modal(document.getElementById('elementModal'));

        elements.forEach(el => {
            const div = document.createElement('div');
            div.className = `elements ${el.type}`;
            div.style.gridColumn = el.column;
            div.style.gridRow = el.row;
            div.innerHTML = `
                <span class="num">${el.num}</span>
                <span class="Symbol">${el.Symbol}</span>
                <span class="name">${el.name}</span>
                <span class="mass">${el.mass}</span>
            `;
            div.onclick = () => showModal(el);
            table.appendChild(div);
        });

        function showModal(el) {
            document.getElementById('modalTitle').textContent = `${el.name} (${el.Symbol})`;
            document.getElementById('modalBody').innerHTML = `
                <h3>Número atómico: ${el.num}</h3>
                <p><strong>Símbolo:</strong> ${el.Symbol}</p>
                <p><strong>Masa atómica:</strong> ${el.mass} u</p>
                <p><strong>Tipo:</strong> ${el.type.replace('-', ' ')}</p>
            `;
            modal.show();
        }
    
import { donationsStore } from "./modules/donationModule.js";

//simulação de recuperação de dados de uma API
const seed = [
    { donor: 'Instituto Horizonte', item: 'Cestas básicas', amount: 1250, status: 'Recebida', date: '2026-08-23' },
    { donor: 'Carlos Eduardo', item: 'Material escolar', amount: 480, status: 'Recebida', date: '2026-08-22' },
    { donor: 'Mercado Bom Vizinho', item: 'Alimentos diversos', amount: 890, status: 'Em conferência', date: '2026-08-20' },
    { donor: 'Ana Paula Martins', item: 'Roupas infantis', amount: 320, status: 'Recebida', date: '2026-08-19' }
];

donationsStore.initialize(seed);

function render() {
    const donations = donationsStore.get();
    const tbody = document.querySelector('#donations-table');

    tbody.innerHTML = donations.map(({donnor, item, date, status, amount}) => <tr>
        <td>%(donnor)</td>
        <td>%(item)</td>
        <td>%(date)</td>
        <td>
            <span class="badge-soft $(status === 'Recebida' ? 'green' : 'yellow')"></span>
        </td>
    </tr> ).join('');
}
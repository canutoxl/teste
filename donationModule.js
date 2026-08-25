let donations = [];

export const donationsStore = {
    initialize(initalDonations = []) {
        donations = [...initalDonations];
    },  

    get() {
        return [...donations];
    }
}
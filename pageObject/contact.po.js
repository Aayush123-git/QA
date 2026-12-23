const {expect}= require ("@playwright/test");

exports.ContactPage = class ContactPage{
    constructor(page){
        this.page = page;
        this.addcontact ='//button[@id="add-contact"]';
        this.fristName = '#firstName';
        this.lastName = '#lastName';
        this.dob = '//input[@placeholder="yyyy-MM-dd"]';
        this.email ='//input[@id="email"]';
        this.phone = '//input[@id="phone"]';
        this.address = '//input[@placeholder="Address 1"]';
        this.city = '//input[@placeholder="City"]';
        this.state = '//input[@placeholder="State or Province"]';
        this.postal = '//input[@placeholder="Postal Code"]';
        this.country = '//input[@placeholder="Country"]';
        this.saveButton = '//button[@id="submit"]';
        this.saveFirstname ='//span[@id="firstName"]';
        this.lastName = '//span[@id="lastName"]';
        this.daveDOB = '//span[@id="birthdate"]';
        this.saveEmail = '//span[@id="email"]';
        this.savePhone = '//span[@id="phone"]';
        this.saveAddress = '//span[@id="address"]';
        this.saveCity = '//span[@id="city"]';
        this.saveState = '//span[@id="state"]';
        this.savePostal = '//span[@id="postalCode"]';
        this.saveCountry = '//span[@id="country"]';
        this.viewCreatedContact = '//th[contains(text(),"Name")]//following::';
        this.editContact = '//button[@id="edit-contact"]';
        this.deleteContact = '//button[@id="delete-contact"]';
        
    
    }
    async contactAdd(firstname, lastname, dob, email, phone, address, city, state, postal, country){
        await this.page.locator(this.addcontact).click();
        await this.page.locator(this.fristName).fill(firstname);
        await this.page.locator(this.lastName).fill(lastname);
        await this.page.locator(this.dob).fill(dob);
        await this.page.locator(this.email).fill(email);
        await this.page.locator(this.phone).fill(phone);
        await this.page.locator(this.address).fill(address);
        await this.page.locator(this.city).fill(city);
        await this.page.locator(this.state).fill(state);
        await this.page.locator(this.postal).fill(postal);
        await this.page.locator(this.country).fill(country);
        await this.page.locator(this.saveButton).click();
    }

    async validateContactCreted(fName, Name, DOB, Email, Phone, Address, City, State, Postal, Country){
        const fNameValidation = await this.page.locator(this.saveFirstname);
        const lNameValidation = await this.page.locator(this.lastName);
        const dobValidation = await this.page.locator(this.daveDOB);
        const emailValidation = await this.page.locator(this.saveEmail);
        const phoneValidation = await this.page.locator(this.savePhone);
        const addressValidation = await this.page.locator(this.saveAddress);
        const cityValidation = await this.page.locator(this.saveCity);
        const stateValidation = await this.page.locator(this.saveState);
        const postalValidation = await this.page.locator(this.savePostal);
        const countryValidation = await this.page.locator(this.saveCountry);
        await expect(fNameValidation).toHaveText(fName);
        await expect(lNameValidation).toHaveText(lName);
        await expect(lNameValidation).toHaveText(Name);
        await expect(dobValidation).toHaveText(DOB);
        await expect(emailValidation).toHaveText(Email);
        await expect(phoneValidation).toHaveText(Phone);
        await expect(addressValidation).toHaveText(Address);
        await expect(cityValidation).toHaveText(City);
        await expect(stateValidation).toHaveText(State);
        await expect(postalValidation).toHaveText(Postal);
        await expect(countryValidation).toHaveText(Country);
    }

    async viewCreatedContact(){
        await this.page.locator(this.viewCreatedContact).click();
    }

    async viewContact(firstName, lastName) {
        await this.page.getByRole('cell', {
            name: `${firstName} ${lastName}`,
            exact: true
        }).click();
    }

    async contactDelete() {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
        await this.page.getByRole('button', {
            name: 'Delete Contact',
            exact: true
        }).click();
    }
            
    async contactEdit(firstName) {
        await this.page.locator(this.editContact).click();
        await this.page.locator(this.firstName).clear();
        await this.page.locator(this.firstName).fill(firstName);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.Save).click();
    }
}
import { LightningElement, api } from 'lwc';
import { notifyRecordUpdateAvailable } from 'lightning/uiRecordApi';
import { RefreshEvent } from 'lightning/refresh';

export default class RefreshRecord extends LightningElement {
    @api recordId;

    connectedCallback() {
        // Refresh the record's cached fields (record detail, highlights, path)
        if (this.recordId) {
            notifyRecordUpdateAvailable([{ recordId: this.recordId }]).catch((e) =>
                console.error('refreshRecord: record refresh failed', e)
            );
        }
        // Ask the page to reload its standard components, including related lists
        // (e.g. new Presents created by the flow appear in the Letter's Presents list)
        this.dispatchEvent(new RefreshEvent());
    }
}
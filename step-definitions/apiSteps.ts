
import {Given,When, Then} from "@cucumber/cucumber"
import { expect } from "@playwright/test";
import { request } from '@playwright/test';
import { setDefaultTimeout } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import apiconfig from '../apiconfig.json';


let resp:any = "";

let path:string = "";

let body:any = "";



let endpoint = "";

setDefaultTimeout(30000);

Given('endpoint {string}',async function (path) {
    
    endpoint =await  apiconfig.API_URL+path;

});

Given('endpoint',async function (this: CustomWorld) {
    
    endpoint =await  apiconfig.API_URL+this.dt.path;

});

When('user perform GET operation', async function () {

  const apiRequest = await request.newContext();
  resp = await apiRequest.get(endpoint);
  body = await resp.json();
  console.log(body);
});

When('user perform POST operation', async function (this: CustomWorld) {

  const apiRequest = await request.newContext();
  resp = await apiRequest.post(endpoint,{
        data: {
            name: this.dt.name,
            job: this.dt.job
        },
        headers: {
            "Content-Type": "application/json"
        }});
  body = await resp.json();
  console.log(body);
});

When('user perform PUT operation', async function (this: CustomWorld) {

  const apiRequest = await request.newContext();
  resp = await apiRequest.put(endpoint,{
        data: {
            name: this.dt.name,
            job: this.dt.job
        },
        headers: {
            "Content-Type": "application/json"
        }});
  body = await resp.json();
  console.log(body);
});

When('user perform PATCH operation', async function (this: CustomWorld) {

  const apiRequest = await request.newContext();
  resp = await apiRequest.patch(endpoint,{
        data: {
             job: this.dt.job
        },
        headers: {
            "Content-Type": "application/json"
        }});
  body = await resp.json();
  console.log(body);
});

When('user perform DELETE operation', async function () {

  const apiRequest = await request.newContext();
  resp = await apiRequest.delete(endpoint);
 
});

When('user perform mocked GET operation', async function (this: CustomWorld) {
  await this.context.route('**/api/users/2', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        data: {
          id: 2,
          email: 'mock.user@reqres.in',
          first_name: 'Mock',
          last_name: 'User',
          avatar: 'https://example.com/avatar.jpg'
        },
        support: {
          url: 'https://example.com/support',
          text: 'Mock support response'
        }
      })
    });
  });

  const result = await this.page.evaluate(async (apiUrl: string) => {
    const response = await fetch(apiUrl);
    return {
      status: response.status,
      body: await response.json()
    };
  }, endpoint);

  resp = {
    status: async () => result.status
  };
  body = result.body;

  console.log(body);
});

Then('user can validate status code as {string}',async function (string) {
  expect(await resp.status()).toBe(Number(string));
});

Then('user can validate status code',async function (this: CustomWorld) {
  expect(await resp.status()).toBe(Number(this.dt.statuscode));
});



Then('validate email is {string}',async function (string) {
  expect(await body.data[0].email).toBe(string);
});

Then('validate mocked email is {string}', async function (string) {
  expect(await body.data.email).toBe(string);
});

Then('validate email',async function (this: CustomWorld) {
  expect(await body.data[0].email).toBe(this.dt.email);
});


Then('validate email is for single user',async function (this: CustomWorld) {
  expect(await body.data.email).toBe(this.dt.email);
});

Then('validate name and job',async function (this: CustomWorld) {
  expect(await body.name).toBe(this.dt.name);
  expect(await body.job).toBe(this.dt.job);
});

Then('validate job',async function (this: CustomWorld) {
    expect(await body.job).toBe(this.dt.job);
});
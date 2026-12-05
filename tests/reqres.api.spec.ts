import { test, expect } from '@playwright/test';


let token_id:string = "";

test('list all users', async ({ request }) => {
  
    let resp = await request.get("/api/users?page=1");
    const body = await resp.json();
    console.log(body);
    expect(resp.status()).toBe(200);
    expect(body.data[0].email).toBe("george.bluth@reqres.in");

});


test('single users', async ({ request }) => {
  
    let resp = await request.get("/api/users/2");
    const body = await resp.json();
    console.log(body);
    expect(resp.status()).toBe(200);
    expect(body.data.email).toContain("@reqres.in");

});

test('delete users', async ({ request }) => {
  
    let resp = await request.delete("/api/users/2");    
    expect(resp.status()).toBe(204);
});


test('register users', async ({ request }) => {
  
    let resp = await request.post("/api/register",
        {
         data: {
           email: 'eve.holt@reqres.in',
           password: 'pistol'
               }
        });    
    const body = await resp.json();
    console.log(body);
    expect(resp.status()).toBe(200);
    expect(typeof body.id).toBe('number');
    expect(body.id).toBeGreaterThan(0);
    expect(body.token).toBeDefined();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);   

});

test('login users', async ({ request }) => {
  
    let resp = await request.post("/api/login",
        {
         data: {"email": "eve.holt@reqres.in", "password": "cityslicka"}
        });    
    const body = await resp.json();
    console.log(body);
    expect(resp.status()).toBe(200);    
    expect(body.token).toBeDefined();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);  
    token_id =  body.token;

});

test('update users', async ({ request }) => {
  
    let resp = await request.put("/api/users/2",
        {
         data: {"name": "Ankita", "job": "CEO"}
        });    
    const body = await resp.json();
    console.log(body);
    expect(resp.status()).toBe(200);        
    expect(body.name).toBe("Ankita"); 
    expect(body.job).toBe("CEO"); 

});
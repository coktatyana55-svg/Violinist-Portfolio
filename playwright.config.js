// Browser test configuration / Конфігурація браузерних тестів
const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',reporter:[['list'],['html',{open:'never'}]],use:{baseURL:'http://127.0.0.1:8000',browserName:'chromium'},webServer:{command:'python -m http.server 8000 --bind 127.0.0.1',url:'http://127.0.0.1:8000',reuseExistingServer:false}});
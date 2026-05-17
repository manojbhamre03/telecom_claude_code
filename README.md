# Telecom Cart API

Simple cart API that sits in front of Salesforce. No real SF calls - using a test double that mimics context expiry.

## Setup
npm install


## Run
npm run dev

## Test
npm test

## Decisions

- in-memory store, no DB
- fake SF client with 30s TTL on context
- no auth, kept out of scope

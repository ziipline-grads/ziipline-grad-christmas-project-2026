# ziipline-grad-project-2026

## Introduction

This is the repository for the Ziipline Grad 2026 winter project Salesforce

## Environmets

There are two environments:
- Development: where all work and development occurs
- Production: the "final product" environment where approved, finished work ends up

Your logins are (respectively):
- firstname.secondname.sw.dev@ziipline.com
- firstname.secondname.sw@ziipline.com

since this is considered internal the ziipline domain is being used - emails on the account are the users respective ziipline email

## Development

As mentioned development occurs in development, branches should be created off main and throughout its development be kept up to date with main - since main and production will be identical this will ensure smooth development and clean delpoys through git

Since both orgs are scratch dev orgs they contain all the standard Salesforce metadata and this org will only hold custom metadata or edits to existing objects

Therefore it is important for the user to ensure PRs/branches are complete with the implementation


### Walkthrough

In this I will create a new object to walk users through how a development cycle would look / work

In development create a new object 
Setup > Object Manager > New

For this example I will call it NewObject, this will give me its API Name: NewObject__c

Then in the cli I will run the command

`sf project retrieve start --metadata CustomObject:NewObject__c --target-org gradSWDev` (keep in mind your org alias maybe different)

This will create the object locally and in my branch, I add then commit the changes and publish (or push if already published)

Then in github I will have to create a Pull request from my branch into main

This will run some checks and clearly lay out what im changing / adding then I can walk through it with my peers; Once we are happy with it we can merge the pull request

Assuming everything has gone smoothly the changes will make it into production

### Conventions

Individual bits of work need their own branch, this branch is pulled of main. No one works directly on main and each person should develop on their own times

Branches are created based of work items - e.g a workitem in jira with the name XP-90 will be called:

`feature/XP90-{relevant name}`

This is to ensure work is tracked and relevant to what is being developed 
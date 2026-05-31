_Question 1_

From: marissa@startup.com  
Subject: Bad design

Hello,

Sorry to give you the kind of feedback that I know you do not want to hear, but I really hate the new dashboard design. Clearing and deleting indexes are now several clicks away. I am needing to use these features while iterating, so this is inconvenient.

Thanks,  
Marissa

Response: Hi Marissa,

Thanks for the feedback, I can flag this for our product team. Quick access to index management is important when working towards a solution.

I'm going to look at the fastest workaround for your setup and workflow and will get back to you shortly.

Sorry for any inconvinence.

Best, Rohit Chabria

--

_Question 2_:

From: carrie@coffee.com  
Subject: URGENT ISSUE WITH PRODUCTION!!!!

Since today 9:15am we have been seeing a lot of errors on our website. Multiple users have reported that they were unable to publish their feedbacks and that an alert box with "Record is too big, please contact enterprise@algolia.com".

Our website is an imdb like website where users can post reviews of coffee shops online. Along with that we enrich every record with a lot of metadata that is not for search. I am already a paying customer of your service, what else do you need to make your search work?

Please advise on how to fix this. Thanks.

Response: Hi Carrie,

Thanks for flagging, this issue means that one or more records has hit Algolia's 10KB size limit.

This limit applies across all plans and is a technical constraint. In order to solve this, please remove the metadata that isn't used for search before sending it to Algolia. Your database can hold this extra data but Algolia only requires what is searchable or displays as a result.

If you want to take a detailed look at which fields are causing the issue, please refer to the record sizes on the Algolia dashboard.

Best, Rohit Chabria

--

_Question 3_:

From: marc@hotmail.com  
Subject: Error on website

Hi, my website is not working and here's the error:

![error message](./error.png)

Can you fix it please?

Response: Hi Marc,

Thanks for reaching out. Unfortunatly, I'm unsure of the issue at first glance on this issue, could you share some additional info so we can diagnose the issue. - A link to the website - Relevant code related to the issue - When this issue started happening - Or if there is any additional information you think might be related to the issue.

Once we get some additional context, we can work towards resolving this.

Thanks, Rohit Chabria

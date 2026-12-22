
# 💻 Project & Portfolio II

# Project Name: WDP2 Portfolio Project

### Shaina Dawson

🆔 &nbsp; 000#######

📪 &nbsp; sldawson@student.fullsail.edu


![Web Development](https://img.shields.io/badge/Degree-Web%20Development-orange?logo=gnometerminal)
<br>
![Class Name](https://img.shields.io/badge/Class-Project%20and%20Portfolio%20II-orange?logo=react)



<br>

## 📢 &nbsp; Milestone Check-Ins

Each week I will summarize my milestone activity and progress by writing a stand-up. A stand-up is meant to be a succinct update on how things are going.  
Use the prompts below as a guide on what to write about.    
For each Milestone #2-4, you should use all 4 icons.   

⚙️ Overview - What I worked on this past week
<br>
🌵 Challenges - What problems did I have & how I'm addressing them
<br>
🏆 Accomplishments - What is something I "leveled up" on this week
<br>
🔮 Next Steps - What I plan to prioritize and do next

<br>

### Milestone 1

For this milestone you will have created a wireframe prototype in Figma.   
Post your link here, so you have easy access to it.
- [Figma Link](https://www.figma.com/proto/R3vacqAw9Xepyn4dJrxbKD/Dawson_Shaina_Milestone1?node-id=2016-2884&p=f&t=sFKk4hvaNJxp6mtK-0&scaling=scale-down&content-scaling=fixed&page-id=2001%3A22)


<br>

### Milestone 2
⚙️ Overview - During this milestone, I focused on developing the foundation of Missing. I transitioned my Figma prototype into a working react application, created reusable components, and implemented react routing to allow users to navigate between the various pages. I also made several iterations to my original prototype to simplify the layout and improve the overall user experience. 
<br>
🌵 Challenges - One of my biggest challenges was determining which features were necessary and which were making the project more complicated than it needed to be. As I began developing the application, I realized that some aspects of my original design needed to be reconsidered. This involved adding and removing pages and rethinking the clickpath of the user. I removed the search field from the evidence locker since users can already search for investigations on the Cases page. I also had to troubleshoot routing issues and determine how to effectively use reusable components throughout the application. 
<br>
🏆 Accomplishments - I successfully created seven pages: Home, Cases, Case Details, Investigation Board, Evidence Locker, Profile and About. I implemented React Routing, created reusable button and card components, and developed a consistent navigation bar and footer. I also simplified the profile page while retaining basic account settings and organized the application to prepare for data intergration.
<br>
🔮 Next Steps - I plan to focus on implementing functionality. This includes intergrating an external API, setting up the Node and express backend, and using LocalStorage to persist user information, saved investigations, and investigation history. I also plan to use react flow for the interactive investigation board, case searching and filtering, dynamic case details, and evidence pop up windows. If time permits I'd love to also explore the option of ai intergration specifically for analyzing user submitted theories. 

<br>

Please discuss the following:  
#### Page #1
- Home
- This is the main page where users can view featured cases, recently added investigations, and navigate throughout the website.

#### Page #2
- Profile / Settings
- This page allows users to view and update their profile information and account settings, access saved investigations, and review their investigation history.

#### Page #3
- Case Details
- This page provides an overview of a fictional case, where users can begin an investigation, save the case, or access the Evidence Locker.

#### Page #4
- Investigation Board
- This page allows users to review the case timeline, examine and connect evidence, and develop and submit their own theories.

#### Page #5
- Evidence Locker
- This page allows users to examine and filter evidence associated with a selected investigation.

#### Page #6
- Cases
- This page displays all available cases that users can investigate. It also includes search and filtering options to help users find specific investigations.

#### Page #7
- About
- This page provides information about MISSING, explains how the application works, and includes a Help / FAQs section.

#### Remember that creating a project board, issues, and milestones is 50% of your grade!     
If you are having trouble, contact your instructor ASAP, you might need to be part of the ePortoflio group to have better access.




<br>

### Milestone 3
⚙️ Overview - For this milestone, my primary focus was transitioning Missing from a basic prototype into a fully functional application. I focused on functionality behind the exsisting pages, including searching and filtering investigations, reviewing evidence, saving investigations, connecting clues, and what happens when a user submits a theory. Upon developing these pages I was forced to expand my initial idea to accommodate for all the features I wanted within this application. I used two external libraries, connected an external API, and implemented Local Storage to retain user information and investigation progress. 
<br>
🌵 Challenges - One of the biggest challenges was trying to figure out how to mae the application dynamic without creating mulltiple files that serve the same purpose. Initially The Dissappearence was the only investigation users could interact with, so i had to restructure my data, create array's, and ultimately implement dynamic routing so that each investigation could display its own case information, evidence, and investigation board so the information is not repetitive case by case. Another challenge was understanding how to manage state with react flow, and how to handle the connections between the various nodes. 
<br>
🏆 Accomplishments - This week came with so many wins and accomplishments. I successfully expanded the application, implemented the search, filtering, dynamic routing, explandable evidence details, interactive investigation boards, and case specific theory evaluations. Users are now able to submit theories and receive feedback informing them wether their theory is correct or not. I also continued to iterate on my original prototype as the functionality of the application developed. 
<br>
🔮 Next Steps - I plan to focus on styling for Milestone 4. I also want to hone in on refining the user experience a little more with small tweaks. I want to focus on responsive design, typography, spacing, color consistency, and making this application visually cohesive with my prototype design. 

<br>

Please discuss the following:
#### API    
- [Link to the API that is used in your code](https://randomuser.me/?utm_source=chatgpt.com)    
- I chose the random user API because it allows me to retrieve randomly generated user information, including names and profile images without having to manually create individual profiles for every investigation   
- I used this API in CaseDetails.jsx. I used Fetch API and React's useEffect hook to obtain JSON data that contained three random profiles for each investigation. Each of the case ID's are used as part of the API seed, so each investigation will show it's own consistent set of potential witnesses. I also implemented loading and error stated to handle the API's recponse. 

#### 1st Library
- [Link to the library  ](https://reactflow.dev/?utm_source=chatgpt.com)  
- [Link to library tutorial that you made already.](https://github.com/DawsonShaina-FS/missing-library-tutorial/tree/dev?utm_source=chatgpt.com)    
- I chose Flow because I wanted to allow users to have an interactive workspace where they could visually organize evidence and establish connections between clues. 
- I used React Flow in InvestigationBoard.jsx. I used it to generate draggable evidence nodes, draw connections, and provide zoom and navigation controls within the inestigation board. I also created a button that would allow users to clear the investigation board, and I used local storage to save the node positions and connections separately for each investigation  

#### 2nd Library    
- [Link to the library ](https://www.fusejs.io/?utm_source=chatgpt.com)   
- I chose Fuse.js because searching and locating information are important aspects of the user experience within Missing. I wanted users to be able to search for investigations without having to enter exact case titles or spellings. Fuse.js provides fuzzy search functionality which allows for a more flexible user friendly search experience.    
- I used Fuse.js in Cases.jsx and EvidenceSearch.jsx on the cases page, i used it to allow user to search for investigations. On the EvidenceSearch page I used it to filter evidence based on the selected category. 

#### Persistent Data    
- Local Storage   
- I chose to use Local Storage rather than MongoDB because the application currently operates on the client side and doesn't require backend to retain user information or investigation progress. Local storage allows for refreshing of the page and navigation between pages without losing saved investigations, profile information, evidence connections, or submitted theories. I also used case specific local storage keys to make sure that each investigation maintains its own progress.   
- InvestigationBoard.jsx - Local Storage is used to retain evidence node positions, connections between evidence, and the most recently submitted theory and it's evaluation for each investigation. It's also used to record investigation history and track completed investigations when a user gets a theory correct. 

CaseDetails.jsx - Local Storage is used to save and remove investigations. Saves case IDs are store in ana rray letting users save multiple investigations rather than being limited to only saving one. 

Profile.jsx - Local Storage is used to obtain and show investigations, remove previously saved investigations, and save changes made to the user's display name and email address. 




<br>

### Milestone 4
⚙️ Overview - During this milestone, I primarily focused on styling my application to more closely resemble my original Figma prototype. I also took the time to revisit some of the functionality I implemented during Milestone #3 and make improvements where I felt they were necessary to enhance the overall user experience.
<br>
🌵 Challenges - One of my biggest challenges during this milestone was maintaining design consistency throughout all seven pages of my application. Styling the Investigation Board was particularly challenging because I wanted to incorporate images and make it resemble my original prototype without compromising the functionality I had already implemented using React Flow.
<br>
🏆 Accomplishments - I was able to successfully style all seven pages of my application, implement additional functionality, improve the responsiveness of my application, and make several improvements to the overall user experience. I also implemented lazy loading to improve application performance and took the time to clean up my code and add more descriptive comments.
<br>
🔮 Next Steps - Although I'm satisfied with how my application turned out, there's still quite a bit I'd like to implement in the future. I'd like to incorporate user authentication and a database so users can access their investigations across multiple devices. I'd also like to expand the number of investigations available and improve the way users' theories are evaluated.

<br>

Please discuss the following:  

#### Changes
Since Milestone #3, I've made quite a few changes to my application, both visually and in regard to its functionality. Some of these changes include:

- Styled all seven pages to more closely resemble my original Figma prototype.
- Incorporated images for each investigation and its corresponding evidence.
- Implemented interactive witness profiles so users can view witness statements, credibility, and investigator notes.
- Implemented evidence modals that allow users to review more detailed information without having to navigate away from the Evidence Locker.
- Improved the appearance of the Investigation Board by incorporating images into my React Flow nodes.
- Updated the Profile page so the users investigator level, achievements, solved cases, and investigation history are no longer static and instead reflect their actual progress.
- Made improvements to the search and filtering interface.
- Implemented an interactive FAQ section on the About page.
- Implemented lazy loading to reduce the initial JavaScript bundle size and improve application performance.
- Incorporated responsive styling throughout the application.
- Cleaned up my code, removed unnecessary styling, and added additional comments.

I also tested the functionality of my application and successfully ran ESLint and a production build with no errors. There is still a warning associated with an external dependency used by React Flow, however it doesn't prevent the application from compiling.

#### Styling
I decided to utilize custom CSS rather than incorporate a CSS framework or styling library because I wanted to have more control over the appearance of my application. Given the amount of time I spent developing my original Figma prototype, it was important to me that the finished application resembled it as closely as possible.

I created a separate stylesheet for each page to keep my styling organized and utilized global styling and CSS variables to maintain design consistency throughout the application. I also continued utilizing my reusable components which saved me quite a bit of time and helped minimize repetitive code.

Throughout the styling process, I utilized Flexbox, CSS Grid, media queries, gradients, transitions, and various hover effects. I wanted to maintain the darker color scheme and light blue accents from my original prototype to create a more immersive investigation experience.

I also wanted to ensure that users weren't limited to accessing the application on a desktop, so I incorporated responsive styling to accommodate various screen sizes. I incorporated reduced motion styling as well for users who prefer less movement and animation.

#### Link To Overview Video
[Overview Video - Coming Soon]
https://fullsailedu-my.sharepoint.com/:v:/g/personal/sldawson_student_fullsail_edu/IQAoO_b1RNquQZCTm9jbZk-CAUbkjtTT5a3eCZFENVFUkEQ?e=H1Ukkw
<br>
<br>
<hr/>

# Project Overview

### Your project will use the MERN Tech Stack and must include the following:

-   A Git Repo, with a master, dev, and milestone branches
-   Readme File that explains your project and tracks your milestones
-   A React Front End
-   React Routing with  _at least_  4 different views/pages
    -   Dashboard/Main
    -   User/Settings
    -   Search
    -   Detail Page
-   Node/Express Backend
-   A Mongo DB Element OR Local Storage for persistent data
-   Connect to at least 1 free API
-   The project must use at least 2 different libraries, not including React itself
    -   One of these libraries you will create a tutorial for in Exercise 01
-   It should look visually appealing and must be easy for the end-user to use and understand. You may use Tailwind or any other front-end library/framework.

**Milestone #1 (Due: Monday of Week 2)**

-   Decide on your topic and theme for your project.
    -   Check out the Free API sites for some ideas of an API that you can utilize
        -   [Apipheny](https://apipheny.io/free-api/)  
            
        -   [Mixed Analytics](https://mixedanalytics.com/blog/list-actually-free-open-no-auth-needed-apis/)  
            
        -   [I Am Sajan](https://iamsajan.com/free-api-without-an-api-key/)  
            
-   Functional Spec that explains the scope of the work and the deadlines that must be met.  
    
-   Create a Wireframe Prototype in Figma that will help non-tech people understand your idea.
    -   Keep in mind that a lot of your bosses will need only high-level concepts and will not be concerned with the actual code. The code is your job.

**Milestone #2 **(Due: Monday of Week 3)****

-   Create your Git Repo using the provided link, which will clone over a blank repo.
-   Start to code your project.
    -   I will not give you a step-by-step guide for this.
    -   At this point, you must use your skills and build it out yourself.
-   Along the way, if you get stuck, you may reach out to the lab assistants, but remember this is YOUR portfolio project, and troubleshooting your own code is a part of this process.
-   By Milestone #2, I am going to be checking that you have a React app that can compile without error and that you have your navigation up and running.

**Milestone #3 **(Due: Monday of Week 4)****

-   By this point, you should have a functional prototype of your project. It might not look pretty yet, but that is what the final week is for.
-   Your Git Repo should have a number of significant commits pushed to it.

**Milestone #4 **(Due: Sunday of Week 4)****

-   Your completed project will be due.
-   You must create a (3 to 10) minute long video that goes through your project, what you did this month, and the technologies that you used to get it working.
    -   Remember it is your job to sell your work and really show it off.

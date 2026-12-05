const e=`Clustering is a fundamental unsupervised learning technique where the goal is to group data into clusters without knowing the true categories in advance.

The problem consists of 4 independent tasks. In each task, you are given a data table and asked to assign each row of the table to a cluster, returning an integer for each row. Except for Task 4, the number of clusters is not given, and you must discover it yourself through data analysis.

## Task 1

You are given points on a plane (2 columns: x, y coordinates) that form distinct clusters. Group the points into clusters.  
Tip: First, try visualizing them.

## Task 2

Each row represents an object with 40 numerical measurements, coming from different instruments and having very different scales. Determine how many clusters exist and group the objects accordingly.

## Task 3

The shapes of the clusters are now different.  
Additionally, some points are **noise** and do not belong to any cluster.  
You are asked to cluster the points belonging to groups and place all noise points together into their own separate cluster (e.g., with label -1).

## Task 4

A public transit company wants to categorize its passengers. Each row is a trip, and you know that there are 5 types of passengers. Categorize each trip into one of the 5 clusters.

| Column | Description |
| :--- | :--- |
| \`departure_time\` | Departure time, e.g., \`07:45\` |
| \`day\` | Day: \`0\` = Sunday, \`1\` = Monday, …, \`6\` = Saturday |
| \`from_stop\` | Boarding stop (\`1\`–\`40\` along each line) |
| \`to_stop\` | Alighting stop |
| \`household_income\` | Annual household income. \`-1\` = did not answer, empty = not recorded |
| \`bus_line\` | Bus line (\`1\`–\`20\`) |

## Submission
You submit a JSON file that contains all the tasks. Its format is described in the given notebook. Cluster labels are arbitrary (\`0, 1, 2…\` or  \`-1, 100, 7…\`); only which elements are grouped together matters.

After submitting the JSON file and provided you used code to solve the problem, paste your entire code into the "Solution Code" field and click "Save code to submission". If you used a Jupyter Notebook (such as the one provided), you can select "Download as .py" or "Export as .py" from your programming environment to easily export and copy all the code. If you solved only Task 1 via the interactive widget without code, explicitly state this in the same field and click save, whereas code is mandatory for Task 2 through Task 4. **Filling in this field is required**, and during evaluation it will be checked that the code you submitted reproduces the JSON file.

## Scoring
Each task is scored using **Adjusted Mutual Information (AMI)** between your clusters and the ground-truth ones. Then, the total score is:

$$
\\text{Score} = 15 \\cdot S_1 + 25 \\cdot S_2 + 25 \\cdot S_3 + 35 \\cdot \\min(1.05 \\cdot S_4, 1)
$$

where $S_i$ is the AMI of your submission for task $i$ (from $0$ to $1$; negative AMI values are set to $0$)`;export{e as default};

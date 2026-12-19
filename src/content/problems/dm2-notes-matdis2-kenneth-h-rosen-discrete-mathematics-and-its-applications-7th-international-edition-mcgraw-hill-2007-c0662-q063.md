---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q063"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 27
question_label: "10.2 Exercise 27"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 686)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that there are four employees in the computer support group of the School of Engineering of a large university. Each employee will be assigned to support one of four different areas: hardware, software, networking, and wireless. Suppose that Ping is qualified to support hardware, networking, and wireless; Quiggley is qualified to support software and networking; Ruiz is qualified to support networking and wireless, and Sitea is qualified to support hardware and software.

a) Use a bipartite graph to model the four employees and their qualifications.
b) Use Hall's theorem to determine whether there is an assignment of employees to support areas so that each employee is assigned one area to support.
c) If an assignment of employees to support areas so that each employee is assigned to one support area exists, find one.

## Hint

The two parts are employees and areas; an edge means the employee is qualified for the area. Check Hall's condition on every subset of employees.

## Solution

a) Bipartite graph with employees $\{$Ping, Quiggley, Ruiz, Sitea$\}$ on one side and areas $\{$hardware, software, networking, wireless$\}$ on the other. Edges: Ping–hardware, Ping–networking, Ping–wireless; Quiggley–software, Quiggley–networking; Ruiz–networking, Ruiz–wireless; Sitea–hardware, Sitea–software.

b) The smallest neighborhoods are $N(\{$Quiggley$\}) = \{$software, networking$\}$, $N(\{$Ruiz$\}) = \{$networking, wireless$\}$ and $N(\{$Sitea$\}) = \{$hardware, software$\}$, each of size $2 \ge 1$; the only pairs with $3$ vertices in their neighborhood are $\{$Ping, Ruiz$\}$, $\{$Quiggley, Ruiz$\}$, $\{$Quiggley, Sitea$\}$ with $|N| = 3 \ge 2$; every larger subset has all four areas as neighbors. Hence $|N(A)| \ge |A|$ for all $A$, and Hall's theorem guarantees an assignment.

c) One assignment is Ping–wireless, Quiggley–software, Ruiz–networking, Sitea–hardware. (It is a complete matching, in fact a perfect one.)

---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q197"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 16
question_label: "10.4 Exercise 16"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: false
---
## Problem

Show that if $G = (V, E)$ is a directed graph and $u$, $v$, and $w$ are vertices in $V$ for which $u$ and $v$ are mutually reachable and $v$ and $w$ are mutually reachable, then $u$ and $w$ are mutually reachable.

## Hint

Join the directed paths through $v$: one from $u$ to $w$, and one from $w$ to $u$.

## Solution

Mutual reachability of $u$ and $v$ gives directed paths from $u$ to $v$ and from $v$ to $u$. Mutual reachability of $v$ and $w$ gives directed paths from $v$ to $w$ and from $w$ to $v$.

Follow the path from $u$ to $v$ and then the path from $v$ to $w$: the result is a directed path from $u$ to $w$. Follow the path from $w$ to $v$ and then the path from $v$ to $u$: the result is a directed path from $w$ to $u$. Both directions exist, so $u$ and $w$ are mutually reachable.

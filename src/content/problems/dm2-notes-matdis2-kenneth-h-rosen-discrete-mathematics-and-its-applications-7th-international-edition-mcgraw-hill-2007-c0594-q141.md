---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q141"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 141
question_label: "Exercise 14"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the closure of a relation $R$ with respect to a property $P$, if it exists, is the intersection of all the relations with property $P$ that contain $R$.

## Hint

The closure is the least element of the family of $P$-relations containing $R$. Compare it with the intersection of the family.

## Solution

Let $\mathcal{F} = \{S \mid S \text{ has property } P \text{ and } R \subseteq S\}$ and suppose the closure $C$ exists, that is, $C$ has property $P$, $R \subseteq C$, and $C \subseteq S$ for every $S \in \mathcal{F}$.

- Since $C \in \mathcal{F}$, the intersection $\bigcap \mathcal{F}$ is contained in $C$.
- Since $C \subseteq S$ for every $S \in \mathcal{F}$, every element of $C$ belongs to every member of $\mathcal{F}$, that is, $C \subseteq \bigcap \mathcal{F}$.

The two inclusions give $C = \bigcap \mathcal{F}$. The argument also shows why existence matters: the intersection $\bigcap \mathcal{F}$ need not have property $P$, and when it does not, no closure exists. If the family is empty, no smallest relation exists.

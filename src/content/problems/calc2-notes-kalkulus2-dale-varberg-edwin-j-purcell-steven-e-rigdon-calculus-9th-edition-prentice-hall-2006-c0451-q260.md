---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q260"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.2 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q260.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

34. Consider the right triangle $ABC$ as shown in Figure 7. Point $A_1$ is determined by drawing a perpendicular to line $AB$ through $C$; $B_1$ is formed by drawing a line parallel to $AC$ through $A_1$. This process is continued to produce $A_2$, $A_3$, $\ldots$, and $B_2$, $B_3$, $\ldots$. Find a series for the areas of the triangles formed in this way and show that the series sums to the area of $\triangle ABC$.

![Right triangle with the chain of perpendiculars and parallels](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q260-fig1.svg)

## Hint

Each triangle is similar to the next, and its hypotenuse becomes a leg of the next triangle. Find the constant ratio between consecutive areas.

## Solution

Let the right angle be at $C$ and write $a = BC$, $h = AC$, $c = AB$. Let $\beta$ be the angle at $B$. Then $\sin\beta = \frac{h}{c}$ and $\cos\beta = \frac{a}{c}$.

The first triangle is $A_1AC$, formed by the perpendicular $CA_1$. Its hypotenuse is $AC = h$, so it is similar to $ABC$ with ratio $\frac{h}{c} = \sin\beta$ and

$$[A_1AC] = \sin^{2}\beta\,[ABC].$$

Next consider $CA_1B_1$. The segment $A_1C$ is a leg of $A_1AC$ but the hypotenuse of $CA_1B_1$. In general each triangle has angles $90^{\circ}$, $\beta$ and $90^{\circ}-\beta$, and its "height", the leg perpendicular to the base line, is the hypotenuse of the next triangle. For consecutive triangles the linear ratio is therefore

$$\frac{A_1B_1}{CA_1} = \frac{a^{2}h/c^{2}}{ah/c} = \frac{a}{c} = \cos\beta,$$

and the same computation repeats at every step (each time the perpendicular leg $u$ and the adjacent leg $v$ of a right triangle satisfy $\frac{\text{next hypotenuse}}{\text{current hypotenuse}} = \cos\beta$). Hence the areas form a geometric series with ratio $\cos^{2}\beta$:

$$[A_1AC] + [CA_1B_1] + [A_1A_2B_1] + [A_2B_2B_1] + \cdots = \sin^{2}\beta\,[ABC]\left(1 + \cos^{2}\beta + \cos^{4}\beta + \cdots\right).$$

Summing the geometric series,

$$\sum = \sin^{2}\beta\,[ABC]\cdot\frac{1}{1-\cos^{2}\beta} = \sin^{2}\beta\,[ABC]\cdot\frac{1}{\sin^{2}\beta} = [ABC].$$

So the series of areas of the triangles formed in this way sums to the area of $\triangle ABC$.

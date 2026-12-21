---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

Find all the $n$-cycles that are subsets of the 36 points in $S$ of the form $(m/6,n/6)$ with $m$ and $n$ in the range $0,1,2,3,4,5$. Then find $\Pi(6)$.

## Hint

Iterate the cat map $(m,n)\mapsto(m+n,\,m+2n)$ modulo $6$ on the $36$ points, decompose the resulting permutation into cycles, and take the least common multiple of the cycle lengths.

## Solution

On the grid $\{(m/6,n/6)\}$ the cat map acts by $(m,n)\mapsto(m+n,\ m+2n)$ mod $6$. Decomposing this permutation of the $36$ points into cycles gives:

- one 1-cycle: $\{(0,0)\}$,
- one 3-cycle: $\{(3/6,0),(3/6,3/6),(0,3/6)\}$,
- two 4-cycles: $\{(4/6,0),(4/6,4/6),(2/6,0),(2/6,2/6)\}$ and $\{(0,2/6),(2/6,4/6),(0,4/6),(4/6,2/6)\}$,
- two 12-cycles: $\{(0,1/6),(1/6,2/6),(3/6,5/6),(2/6,1/6),(3/6,4/6),(1/6,5/6),(0,5/6),(5/6,4/6),(3/6,1/6),(4/6,5/6),(3/6,2/6),(5/6,1/6)\}$ and $\{(1/6,0),(1/6,1/6),(2/6,3/6),(5/6,2/6),(1/6,3/6),(4/6,1/6),(5/6,0),(5/6,5/6),(4/6,3/6),(1/6,4/6),(5/6,3/6),(2/6,5/6)\}$

Since $\Pi(6)$ is the least common multiple of the period of every pixel point,
$$\Pi(6)=\operatorname{lcm}(1,3,4,4,12,12)=12.$$

## Rubric Notes

Official answer key: one 1-cycle: $\{(0,0)\}$. One 3-cycle: $\{(3/6,0),(3/6,3/6),(0,3/6)\}$. Two 4-cycles: $\{(4/6,0),(4/6,4/6),(2/6,0),(2/6,2/6)\}$ and $\{(0,2/6),(2/6,4/6),(0,4/6),(4/6,2/6)\}$. Two 12-cycles as listed above. $\Pi(6)=12$.

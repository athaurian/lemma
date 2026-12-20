---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q091"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 91
question_label: "12.7 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q091.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

21. In determining the specific gravity of an object, its weight in air is found to be $A=36$ pounds and its weight in water is $W=20$ pounds, with a possible error in each measurement of $0.02$ pound. Find, approximately, the maximum possible error in calculating its specific gravity $S$, where $S=A/(A-W)$.

## Hint

Compute $S_{A}=-W/(A-W)^{2}$ and $S_{W}=A/(A-W)^{2}$, then add the absolute values of the two contributions.

## Solution

At $A=36$ and $W=20$,
$$S=\frac{36}{36-20}=\frac{36}{16}=\frac94.$$
The partial derivatives are
$$S_{A}=\frac{(A-W)-A}{(A-W)^{2}}=-\frac{W}{(A-W)^{2}}=-\frac{20}{256}=-\frac{5}{64},$$
$$S_{W}=\frac{A}{(A-W)^{2}}=\frac{36}{256}=\frac{9}{64}.$$
With $|dA|$ and $|dW|$ at most $0.02$,
$$\Delta S\approx |S_{A}|\,dA+|S_{W}|\,dW=\left(\frac{5}{64}+\frac{9}{64}\right)(0.02)=\frac{14}{64}\cdot\frac{1}{50}=\frac{7}{1600}=0.004375.$$
So $S=9/4$, with a maximum possible error of about $0.0044$.
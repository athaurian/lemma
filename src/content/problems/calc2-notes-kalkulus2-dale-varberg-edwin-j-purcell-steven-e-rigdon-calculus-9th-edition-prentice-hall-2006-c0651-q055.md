---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q055"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 55
question_label: "12.6 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q055.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

19. A boy's toy boat slips from his grasp at the edge of a straight river. The stream carries it along at 5 feet per second. A crosswind blows it toward the opposite bank at 4 feet per second. If the boy runs along the shore at 3 feet per second following his boat, how fast is the boat moving away from him when $t=3$ seconds?

## Hint

Put the motion in coordinates. At time $t$ the boat is at $(5t,4t)$ and the boy is at $(3t,0)$.

## Solution

Let the river run along the $x$-axis. Then the boat's position is $(5t,4t)$ and the boy's position is $(3t,0)$. Their separation is
$$d(t)=\sqrt{(5t-3t)^{2}+(4t)^{2}}=\sqrt{4t^{2}+16t^{2}}=2\sqrt{5}\,t.$$
Hence
$$\frac{dd}{dt}=2\sqrt{5}\approx 4.47\ \text{feet per second},$$
which is constant, so at $t=3$ seconds the boat is moving away from the boy at $2\sqrt{5}$ feet per second.
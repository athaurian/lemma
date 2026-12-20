---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 34
question_label: "11.2 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

34. A company will build a plant to manufacture refrigerators to be sold in cities A, B, and C in quantities $a$, $b$, and $c$, respectively, each year. Where is the best location for the plant, that is, the location that will minimize delivery costs (see Problem 33)?

## Hint

Delivery cost is proportional to quantity times distance, so minimize $a|PA| + b|PB| + c|PC|$.

## Solution

Model the cost as proportional to the total distance-weighted haul,

$$F(P) = a|PA| + b|PB| + c|PC|.$$

By the equilibrium analysis of Problems 31-33, the minimizing point $P$ is where the three vectors from $P$ to $A$, $B$, $C$ with magnitudes proportional to $a$, $b$, $c$ balance. If the three segments can form a triangle (no angle at $P$ forced to be $180^\circ$), the angles at $P$ between the directions to the cities satisfy

$$\cos\gamma_{ij} = \frac{w_k^2 - w_i^2 - w_j^2}{2w_iw_j},$$

where $w_i = a, b, c$ are the quantities. If one vertex angle of triangle $ABC$ is at least $120^\circ$, the minimum is at that vertex. In practice, the plant should be located at that equilibrium point, or at the city where the weighted angles rule indicates.

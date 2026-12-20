---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q094"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q094.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

Find the total force exerted by the water on all sides of a cube of edge length 2 feet if its top is horizontal and 100 feet below the surface of a lake.

## Hint

Each vertical face is a 2-by-2 square spanning depths 100 to 102, the top face is at depth 100, and the bottom face is at depth 102.

## Solution

For one vertical face, at depth $y$, $100 \le y \le 102$,

$$F_v = \int_{100}^{102}62.4\cdot 2y\,dy = 62.4\left(102^2-100^2\right) = 62.4(404) = 25{,}209.6\ \text{lb}.$$

The four vertical faces carry $4(25{,}209.6) = 100{,}838.4$ lb.

The horizontal top face has area 4 ft² at depth 100, so the water pushes it down with $62.4(100)(4) = 24{,}960$ lb. At depth 102 the bottom face, also 4 ft², carries $62.4(102)(4) = 25{,}459.2$ lb upward.

Adding the magnitudes on all six faces,

$$F = 100{,}838.4+24{,}960+25{,}459.2 = 151{,}257.6\ \text{lb}.$$

The net force is $25{,}459.2-24{,}960 = 499.2$ lb upward, the buoyant force, which equals the weight of the displaced water $62.4(8)$.

\boxed{151{,}257.6\ \text{lb}}

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q187.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

It will require the same amount of work to empty a cone-shaped tank and a cylindrical tank of water by pumping it over the rim if both tanks have the same height and volume.

## Hint

Pumping over the rim costs $\rho g$ times the first moment of the volume about the rim, which depends on the shape and not only on the volume.

## Solution

Let the tank have height $H$ and horizontal cross-sectional area $A(y)$ at height $y$ above the bottom. Lifting a slab of volume $A(y)\,dy$ to the rim requires work $\rho g (H - y) A(y)\, dy$, so

$$W = \rho g \int_0^H (H - y) A(y)\, dy = \rho g V d,$$

where $V$ is the volume and $d$ is the depth of the centroid below the rim.

For the cylinder the centroid is at mid-height, so $d = H/2$ and $W_{\text{cyl}} = \rho g V H / 2$.

For the cone the centroid lies a quarter of the height above its base. If the base is at the rim, then $d = H/4$ and $W = \rho g V H / 4$. If the apex is at the rim, then $d = 3H/4$ and $W = 3\rho g V H / 4$. Neither value equals $\rho g V H / 2$, so the works differ.

$$\boxed{\text{False}}$$

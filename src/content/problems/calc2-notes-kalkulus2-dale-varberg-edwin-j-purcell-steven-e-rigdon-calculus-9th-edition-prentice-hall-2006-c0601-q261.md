---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q261"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 25
question_label: "11.10 Sample Test 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q261.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What heading and airspeed are required for an airplane to fly 450 miles per hour due north if a wind of 100 miles per hour is blowing in the direction N $60^\circ$ E?

## Hint

Set the airspeed vector plus the wind vector equal to the desired ground velocity $(0,450)$, taking east as the positive $x$ and north as the positive $y$.

## Solution

The wind is $100\,\mathbf{u}$ with $\mathbf{u} = (\sin 60^\circ,\cos 60^\circ) = (\sqrt{3}/2, 1/2)$, that is $(86.60, 50)$. The desired ground velocity is $(0,450)$. The airspeed vector must satisfy

$$\mathbf{v}_{\text{air}} + (86.60,50) = (0,450) \implies \mathbf{v}_{\text{air}} = (-86.60,\, 400).$$

Its magnitude is the airspeed:

$$|\mathbf{v}_{\text{air}}| = \sqrt{86.60^2+400^2} \approx 409 \text{ mph}.$$

The heading is measured west of north by the angle whose tangent is $86.60/400$, that is $12.2^\circ$. So the heading is N $12.2^\circ$ W with airspeed $409$ mph.

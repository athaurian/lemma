---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q005"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 52
question_label: "7.2 Exercise 52"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q005.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 49-54, use integration by parts to derive the given formula.*

$$\int e^{\alpha z}\cos \beta z \, dz = \frac{e^{\alpha z}(\alpha \cos \beta z + \beta \sin \beta z)}{\alpha^2 + \beta^2} + C$$

## Hint

Integrate by parts twice and solve the resulting equation for the unknown integral.

## Solution

Let $I = \int e^{\alpha z}\cos \beta z \, dz$. With $u = \cos \beta z$ and $dv = e^{\alpha z}dz$, $du = -\beta\sin \beta z \, dz$ and $v = \frac{e^{\alpha z}}{\alpha}$:

$$I = \frac{e^{\alpha z}}{\alpha}\cos \beta z + \frac{\beta}{\alpha}\int e^{\alpha z}\sin \beta z \, dz.$$

For $J = \int e^{\alpha z}\sin \beta z \, dz$ use $u = \sin \beta z$, $dv = e^{\alpha z}dz$:

$$J = \frac{e^{\alpha z}}{\alpha}\sin \beta z - \frac{\beta}{\alpha}\int e^{\alpha z}\cos \beta z \, dz = \frac{e^{\alpha z}}{\alpha}\sin \beta z - \frac{\beta}{\alpha}I.$$

Substituting,

$$I = \frac{e^{\alpha z}}{\alpha}\cos \beta z + \frac{\beta}{\alpha}\left(\frac{e^{\alpha z}}{\alpha}\sin \beta z - \frac{\beta}{\alpha}I\right) = \frac{e^{\alpha z}(\alpha\cos \beta z + \beta\sin \beta z)}{\alpha^2} - \frac{\beta^2}{\alpha^2}I.$$

Thus $I\frac{\alpha^2 + \beta^2}{\alpha^2} = \frac{e^{\alpha z}(\alpha\cos \beta z + \beta\sin \beta z)}{\alpha^2}$ and

$$I = \boxed{\frac{e^{\alpha z}(\alpha\cos \beta z + \beta\sin \beta z)}{\alpha^2 + \beta^2} + C}.$$


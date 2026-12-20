---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 33
question_label: "10.7 Exercise 33"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

33. First Old Goat Problem: A goat is tethered to the edge of a circular pond of radius $a$ by a rope of length $ka$ ($0 < k \le 2$). Use the method of this section to find its grazing area (the shaded area in Figure 8). Note: We solved this problem once before (Problem 77 of Section 6.8); you should be able to make your answers agree.

## Hint

The grazing area is the disk of radius $ka$ around the tether point minus the part of the pond that lies inside that disk.

## Solution

Place the pond as $x^2 + y^2 \le a^2$ and the tether point at $(a, 0)$. The goat reaches every point of the disk of radius $ka$ centered at $(a, 0)$ that is outside the pond, so the grazing area is

$$A = \pi k^2a^2 - (\text{overlap of the two disks}).$$

For two disks of radii $R = ka$ and $a$ at distance $a$, the standard lens formula gives

$$\text{overlap} = k^2a^2\arccos\frac{k}{2} + a^2\arccos\left(1 - \frac{k^2}{2}\right) - \frac{ka^2}{2}\sqrt{4 - k^2}.$$

Hence

$$A = \pi k^2a^2 - k^2a^2\arccos\frac{k}{2} - a^2\arccos\left(1 - \frac{k^2}{2}\right) + \frac{ka^2}{2}\sqrt{4 - k^2}.$$

At $k = 1$ this reduces to $a^2(\pi/3 + \sqrt3/2)$, and at $k = 2$ to $3\pi a^2$, when the pond lies entirely inside the rope disk.
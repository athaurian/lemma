---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q499"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 46
question_label: "11.5 Exercise 46"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

46. Assuming that the orbits of the earth about the sun and the moon about the earth lie in the same plane and are circular, we can represent the motion of the moon by

$$\mathbf{r}(t) = [93\cos(2\pi t) + 0.24\cos(26\pi t)]\mathbf{i} + [93\sin(2\pi t) + 0.24\sin(26\pi t)]\mathbf{j},$$

where $\mathbf{r}(t)$ is measured in millions of miles.

(a) What are the proper units for $t$?

(b) Plot the path traced by the moon as the earth makes one revolution around the sun.

(c) What is the period of each of the two motions?

(d) What is the maximum distance that the moon is from the sun?

(e) What is the minimum distance that the moon is from the sun?

(f) Is there ever a time that the moon is stationary with respect to the sun?

(g) What are the velocity, speed, and acceleration of the moon when $t = 1/2$?

## Hint

The terms $93(\cos 2\pi t\,\mathbf{i} + \sin 2\pi t\,\mathbf{j})$ and $0.24(\cos 26\pi t\,\mathbf{i} + \sin 26\pi t\,\mathbf{j})$ describe the earth's orbit and the moon's motion about the earth.

## Solution

(a) Since $2\pi t$ must advance by $2\pi$ for one revolution in one year, $t$ is measured in years.

(b) The path is the epicycle of Problem 45 with $R_p = 93$, $R_m = 0.24$: a wavy curve with $13$ loops per year between radii $92.76$ and $93.24$ million miles.

(c) Earth: $t = 1$ year. Moon: $26\pi t = 2\pi$ gives $t = 1/13$ year.

(d) Maximum $= 93 + 0.24 = 93.24$ million miles.

(e) Minimum $= 93 - 0.24 = 92.76$ million miles.

(f) No. Stationarity would require $93 = 13\cdot 0.24 = 3.12$ (the angular speeds $2\pi$ and $26\pi$ must give equal linear speeds), which is false.

(g) At $t = 1/2$: $\cos(2\pi t) = \cos 13\pi = -1$ and $\sin(2\pi t) = \sin 13\pi = 0$. Differentiating,

$$\mathbf{v}(t) = [-186\pi\sin(2\pi t) - 6.24\pi\sin(26\pi t)]\mathbf{i} + [186\pi\cos(2\pi t) + 6.24\pi\cos(26\pi t)]\mathbf{j},$$

so $\mathbf{v}(1/2) = (0 - 0)\mathbf{i} + (-186\pi - 6.24\pi)\mathbf{j} = -192.24\pi\,\mathbf{j} \approx -603.9\,\mathbf{j}$ million miles per year.

$$s(1/2) = 192.24\pi \approx 603.9 \text{ million miles per year},$$

and

$$\mathbf{a}(t) = [-372\pi^2\cos(2\pi t) - 162.24\pi^2\cos(26\pi t)]\mathbf{i} + [-372\pi^2\sin(2\pi t) - 162.24\pi^2\sin(26\pi t)]\mathbf{j},$$

so $\mathbf{a}(1/2) = (372\pi^2 + 162.24\pi^2)\mathbf{i} = 534.24\pi^2\,\mathbf{i} \approx 5272\,\mathbf{i}$ million miles per year$^2$.

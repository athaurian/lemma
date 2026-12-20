---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q498"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 45
question_label: "11.5 Exercise 45"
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

45. In many places in the solar system, a moon orbits a planet, which in turn orbits the sun. In some cases the orbits are very close to circular. We will assume that these orbits are circular with the sun at the center of the planet's orbit and the planet at the center of the moon's orbit. We will further assume that all motion is in a single $xy$-plane. Suppose that in the time the planet orbits the sun once the moon orbits the planet ten times.

(a) If the radius of the moon's orbit is $R_m$ and the radius of the planet's orbit about the sun is $R_p$, show that the motion of the moon with respect to the sun at the origin could be given by

$$x = R_p\cos t + R_m\cos 10t, \qquad y = R_p\sin t + R_m\sin 10t.$$

(b) For $R_p = 1$ and $R_m = 0.1$, plot the path traced by the moon as the planet makes one revolution around the sun.

(c) Find one set of values for $R_p$, $R_m$, and $t$ so that at time $t$ the moon is motionless with respect to the sun.

## Hint

The moon's position is the sum of the planet's circular motion and the moon's motion relative to the planet.

## Solution

(a) The planet is at $R_p\langle \cos t, \sin t\rangle$ and the moon, making ten revolutions per one of the planet, is at $R_m\langle \cos 10t, \sin 10t\rangle$ relative to the planet. Adding gives the stated equations.

(b) The path is a ten-lobed epicycle around a circle: the moon traces a wavy curve with $10$ outer loops per revolution, lying between radii $R_p - R_m = 0.9$ and $R_p + R_m = 1.1$.

(c) The velocity is

$$\mathbf{v} = \langle -R_p\sin t - 10R_m\sin 10t,\, R_p\cos t + 10R_m\cos 10t\rangle.$$

It vanishes exactly when $R_p = 10R_m$ and $10t = t + \pi + 2k\pi$, that is, $t = \pi(1 + 2k)/9$. For example, with $R_p = 1$, $R_m = 0.1$, and $t = \pi/9$: $\sin 10t = \sin(10\pi/9) = -\sin(\pi/9)$, $\cos 10t = \cos(10\pi/9) = -\cos(\pi/9)$, so $R_p\langle\sin t,\cos t\rangle = -10R_m\langle\sin 10t,\cos 10t\rangle$ and $\mathbf{v} = \mathbf{0}$.

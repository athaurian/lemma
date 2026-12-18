---
id: "calc1-notes-varberg-calculus-c0329-q115"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 22
question_label: "6.4 Exercise 22"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 20
    id: calc1-notes-varberg-calculus-c0329-q113

---

## Problem

Suppose that the wheel of Problem 20 turns at a constant rate $v = du/dt$, where $t$ is time. Then $u = vt$.

(a) Show that the speed $ds/dt$ of $P$ along the cycloid is
$$\frac{ds}{dt} = 2av\left|\sin\frac{vt}{2}\right|.$$

(b) When is the speed a maximum and when is it a minimum?

(c) Explain why a bug on a wheel of a car going 60 miles per hour is itself sometimes traveling at 120 miles per hour.

## Hint

Differentiate the squared speed from Problem 21 and take the square root; the bug's speed is the magnitude of the velocity.

## Solution

(a) From Problem 21, $(ds/du)^2 = 4a^2\sin^2(u/2)$, so $ds/du = 2a|\sin(u/2)|$. With $u = vt$ and the chain rule,
$$\frac{ds}{dt} = \frac{ds}{du}\cdot\frac{du}{dt} = 2av\left|\sin\frac{vt}{2}\right|.$$

(b) The speed is a maximum ($2av$) when $\left|\sin\frac{vt}{2}\right| = 1$, i.e. $\frac{vt}{2} = \frac{\pi}{2} + k\pi$, so $t = \boxed{\frac{(2k+1)\pi}{v}}$ (the top of the wheel). It is a minimum ($0$) when $\frac{vt}{2} = k\pi$, so $t = \boxed{\frac{2k\pi}{v}}$ (the point is on the ground, momentarily at rest).

(c) The car moves at speed $v$ (the center of the wheel). A point on the rim has velocity equal to the center's velocity plus the rotational velocity of magnitude $v$ tangent to the rim. At the top of the wheel the two add, giving $2v = 120$ mph; at the bottom they cancel and the point is momentarily at rest.

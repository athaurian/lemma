---
id: "calc1-uas-2023-q02"
course: "calc1"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2023/2024)"
paper_slug: "calc1-uas-2023"
question_number: 2
question_label: "2a-b"
points: 25
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2023-q02.py"
source_files:
  - "calc_01/exams/uas-2023/uas_2023_soal.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan kurva $\alpha$ sebagai berikut.

$$x = 8\cos^3 t; \quad y = 8\sin^3 t; \quad 0 \le t \le \frac{\pi}{2}$$

(a) (10 poin) Tentukan panjang kurva $\alpha$ tersebut.

(b) (15 poin) Jika kurva $\alpha$ itu diputar mengelilingi sumbu $x$, tentukan luas permukaan benda putar yang terbentuk.

## Hint

For an arc given parametrically, $ds = \sqrt{(x'(t))^2 + (y'(t))^2}\,dt$. The surface of revolution about the $x$-axis adds the factor $2\pi y$ to the same $ds$.

## Solution

**Part (a).** Differentiate the parametrization:

$$x'(t) = -24\cos^2 t \sin t, \qquad y'(t) = 24\sin^2 t \cos t.$$

Then

$$(x'(t))^2 + (y'(t))^2 = 576\cos^4 t \sin^2 t + 576\sin^4 t \cos^2 t = 576\sin^2 t \cos^2 t \bigl(\cos^2 t + \sin^2 t\bigr) = 576\sin^2 t \cos^2 t.$$

On $0 \le t \le \frac{\pi}{2}$ both $\sin t$ and $\cos t$ are nonnegative, so

$$ds = 24\sin t \cos t\,dt = 12\sin(2t)\,dt.$$

The length is

$$L = \int_0^{\pi/2} 12\sin(2t)\,dt = 12\left[-\frac{\cos(2t)}{2}\right]_0^{\pi/2} = 12\left(\frac{1}{2} + \frac{1}{2}\right) = \boxed{12}.$$

**Part (b).** For rotation about the $x$-axis,

$$S = 2\pi \int_0^{\pi/2} y(t)\,ds = 2\pi \int_0^{\pi/2} 8\sin^3 t \cdot 24\sin t \cos t\,dt = 384\pi \int_0^{\pi/2} \sin^4 t \cos t\,dt.$$

Substitute $u = \sin t$, $du = \cos t\,dt$, with $u$ running from $0$ to $1$:

$$S = 384\pi \int_0^1 u^4\,du = 384\pi \cdot \frac{1}{5} = \boxed{\frac{384\pi}{5}} \approx 241.27.$$

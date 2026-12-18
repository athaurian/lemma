---
id: "calc1-tk-02-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 1
question_label: "Topik 1"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q01.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The fraction bar in the profile is a vector path in the PDF, so y = 3/x is read from the stacked spans 3 over x."
---

## Problem

Sebuah perusahaan merancang ornamen taman berbentuk terompet dengan profil kurva $y = \dfrac{3}{x}$, $2 \le x \le 6$.

Kurva tersebut digunakan untuk menentukan bentuk ornamen dan kebutuhan materialnya.

a. Seorang desainer ingin memasang panel dekoratif pada bidang di bawah profil ornamen. Hitung luas daerah yang dibatasi oleh kurva, sumbu-$x$, garis $x = 2$, dan garis $x = 6$.

b. Teknisi ingin mengetahui luas penampang melintang ornamen pada bagian antara $x = 2$ dan $x = 4$. Hitung luas daerah yang dibatasi oleh kurva, sumbu-$x$, garis $x = 2$, dan garis $x = 4$.

c. Ornamen dibuat dengan memutar profil kurva terhadap sumbu-$x$. Hitung volume ruang yang dibatasi oleh permukaan ornamen tersebut.

d. Untuk memperkirakan kebutuhan material pelapis, hitung luas permukaan ornamen yang terbentuk dari pemutaran kurva terhadap sumbu-$x$.

## Hint

Every part is a definite integral of a power of $x$. The area is direct, the volume uses the disk method, and the surface area uses $S = 2\pi\int y\sqrt{1+(y')^2}\,dx$ with $y = 3/x$.

## Solution

With $y = \dfrac{3}{x}$ and $y' = -\dfrac{3}{x^2}$ on $[2, 6]$:

**a. Area from $x = 2$ to $x = 6$.**

$$A = \int_2^6 \frac{3}{x}\,dx = 3[\ln x]_2^6 = \boxed{3\ln 3} \approx 3.2958.$$

**b. Area from $x = 2$ to $x = 4$.**

$$A = \int_2^4 \frac{3}{x}\,dx = 3[\ln x]_2^4 = \boxed{3\ln 2} \approx 2.0794.$$

**c. Volume of the solid of revolution about the $x$-axis.**

$$V = \pi\int_2^6 \left(\frac{3}{x}\right)^2 dx = 9\pi\int_2^6 x^{-2}\,dx = 9\pi\left[-\frac{1}{x}\right]_2^6 = 9\pi\left(\frac{1}{2}-\frac{1}{6}\right) = \boxed{3\pi} \approx 9.4248.$$

**d. Surface area of the solid of revolution.**

$$S = 2\pi\int_2^6 \frac{3}{x}\sqrt{1+\frac{9}{x^4}}\,dx.$$

Substitute $t = \dfrac{3}{x^2}$, so $dt = -\dfrac{6}{x^3}\,dx$ and $\dfrac{3}{x}\,dx = -\dfrac{3}{2t}\,dt$. The limits $x = 2$ and $x = 6$ become $t = \dfrac{3}{4}$ and $t = \dfrac{1}{12}$:

$$S = 2\pi\cdot\frac{3}{2}\int_{1/12}^{3/4}\frac{\sqrt{1+t^2}}{t}\,dt = 3\pi\left[\sqrt{1+t^2}+\frac{1}{2}\ln\frac{\sqrt{1+t^2}-1}{\sqrt{1+t^2}+1}\right]_{1/12}^{3/4}.$$

At $t = \dfrac{3}{4}$ the bracket is $\dfrac{5}{4}-\ln 3$, and at $t = \dfrac{1}{12}$ it is $\dfrac{\sqrt{145}}{12}+\ln(\sqrt{145}-12)$, so

$$S = \boxed{3\pi\left(\frac{5}{4}-\ln 3-\frac{\sqrt{145}}{12}-\ln(\sqrt{145}-12)\right)} \approx 21.9381.$$

The four answers are approximately $3.2958$, $2.0794$, $9.4248$, and $21.9381$.

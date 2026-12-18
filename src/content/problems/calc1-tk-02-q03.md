---
id: "calc1-tk-02-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 3
question_label: "Topik 3"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q03.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (pp. 3-4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical in the profile is a drawn vector path in the PDF, not text, so y = 2*sqrt(x) was read from the span positions and the radical path."
---

## Problem

Sebuah perusahaan mobil akan meluncurkan model mobil terbarunya dan memesan reflektor lampu depan kepada sebuah perusahaan lampu. Reflektor dirancang berbentuk mangkuk, dengan profil mengikuti kurva

$$y = 2\sqrt{x}, \quad 0 \le x \le 3,$$

dengan $x$ dan $y$ dalam cm. Permukaan reflektor terbentuk dari pemutaran profil kurva tersebut terhadap sumbu-$x$.

a. Pabrik mobil menetapkan bahwa dudukan lampu pada mobil hanya dapat menampung reflektor dengan volume ruang 56 cm$^3$ dan toleransi $\pm$ 2%. Hitung volume ruang di dalam reflektor, yaitu ruang yang dibatasi oleh permukaan reflektor dan bidang $x = 3$. Apakah desain reflektor tersebut memenuhi standar yang ditetapkan pabrik mobil?

b. Seluruh permukaan reflektor akan dilapisi bahan pemantul cahaya yang tipis. Berapa luas bahan pemantul cahaya yang dibutuhkan untuk satu reflektor?

c. Untuk menguatkan reflektor, dipasang rangka kawat berbentuk seperti sangkar burung. Rangka terdiri atas empat batang kawat yang melengkung mengikuti profil kurva, dari titik puncak $(0, 0)$ sampai tepi reflektor di $x = 3$, dipasang dengan selang sudut yang sama $(90^\circ)$. Selain itu, ada satu cincin kawat berbentuk lingkaran pada tepi reflektor di $x = 3$. Hitung panjang total kawat yang dibutuhkan untuk satu rangka.

d. Harga bahan untuk membuat satu reflektor adalah sebagai berikut:

- Pelat aluminium sebagai bahan utama: Rp500 per cm$^2$.
- Bahan pemantul cahaya: Rp300 per cm$^2$.
- Kawat rangka penguat: Rp200 per cm.

Luas pelat yang dibutuhkan sama dengan luas permukaan reflektor. Tentukan biaya bahan untuk membuat satu reflektor lengkap dengan rangkanya.

## Hint

The profile is a power curve, which turns the disk method and the surface-of-revolution formula into elementary integrals of $\sqrt{x+1}$. The frame is four copies of the profile arc length plus the circumference of the rim circle at $x = 3$.

## Solution

With $y = 2\sqrt{x}$ and $y' = \dfrac{1}{\sqrt{x}}$ on $[0, 3]$:

**a. Volume and the 56 cm$^3$ standard.**

$$V = \pi\int_0^3 (2\sqrt{x})^2\,dx = 4\pi\int_0^3 x\,dx = 4\pi\left[\frac{x^2}{2}\right]_0^3 = \boxed{18\pi} \approx 56.5487 \text{ cm}^3.$$

The tolerance is $56 \pm 2\%$, that is $[54.88, 57.12]$ cm$^3$. Since $56.5487$ lies in that interval, the design meets the standard.

**b. Surface area.**

$$S = 2\pi\int_0^3 2\sqrt{x}\sqrt{1+\frac{1}{x}}\,dx = 4\pi\int_0^3\sqrt{x+1}\,dx = 4\pi\left[\frac{2}{3}(x+1)^{3/2}\right]_0^3 = \frac{8\pi}{3}(8-1) = \boxed{\frac{56\pi}{3}} \approx 58.6431 \text{ cm}^2.$$

**c. Total wire length.**

The arc length of the profile is

$$\int_0^3\sqrt{1+\frac{1}{x}}\,dx = \int_0^3\frac{\sqrt{x+1}}{\sqrt{x}}\,dx = \left[\sqrt{x^2+x}+\frac{1}{2}\ln\left(2x+1+2\sqrt{x^2+x}\right)\right]_0^3 = 2\sqrt{3}+\ln(2+\sqrt{3}) \approx 4.7811.$$

Four curved wires need $4(2\sqrt{3}+\ln(2+\sqrt{3})) \approx 19.1242$ cm. The rim circle at $x = 3$ has radius $2\sqrt{3}$, so its circumference is $4\pi\sqrt{3} \approx 21.7656$ cm. The total is

$$\boxed{8\sqrt{3}+4\ln(2+\sqrt{3})+4\pi\sqrt{3}} \approx 40.8898 \text{ cm}.$$

**d. Material cost.**

| Item | Quantity | Unit price | Cost |
| --- | --- | --- | --- |
| Aluminium plate | $58.6431$ cm$^2$ | Rp500 | Rp29,321.53 |
| Reflective layer | $58.6431$ cm$^2$ | Rp300 | Rp17,592.92 |
| Frame wire | $40.8898$ cm | Rp200 | Rp8,177.97 |

$$\text{Total} = \boxed{800\cdot\frac{56\pi}{3}+200\left(8\sqrt{3}+4\ln(2+\sqrt{3})+4\pi\sqrt{3}\right)} \approx \text{Rp}55,092.42.$$

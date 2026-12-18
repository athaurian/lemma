---
id: "calc1-tk-02-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 4
question_label: "Topik 4"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q04.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical in the dome profile is a drawn vector path in the PDF, not text, so y = sqrt(100 - x^2) was read from the span positions and the radical path."
---

## Problem

Sebuah perusahaan karoseri mendapat pesanan untuk memasang lampu sirene pada armada ambulans baru sebuah rumah sakit. Lampu sirene ditutup kubah transparan yang permukaannya terbentuk dari pemutaran kurva

$$y = \sqrt{100 - x^2}, \quad 5 \le x \le 10,$$

terhadap sumbu-$x$, dengan $x$ dan $y$ dalam cm.

a. Agar modul lampu LED di dalamnya muat, rumah lampu pada atap ambulans dirancang untuk kubah dengan volume ruang 650 cm$^3$ dan toleransi $\pm$ 1%. Hitung volume ruang di dalam kubah, yaitu ruang yang dibatasi oleh permukaan kubah dan bidang $x = 5$. Apakah desain kubah tersebut memenuhi standar yang ditetapkan?

b. Seluruh permukaan kubah akan dilapisi lapisan tipis pelindung sinar UV. Berapa luas bahan pelindung UV yang dibutuhkan untuk satu kubah?

c. Untuk melindungi kubah dari benturan, kubah dipasangi rangka kawat pelindung berbentuk seperti sangkar burung. Rangka terdiri atas empat batang kawat yang melengkung mengikuti profil kubah, dari puncak kubah $(10, 0)$ sampai tepi kubah di $x = 5$, dipasang dengan selang sudut yang sama $(90^\circ)$. Selain itu, ada satu cincin kawat berbentuk lingkaran pada tepi kubah di $x = 5$. Hitung panjang total kawat yang dibutuhkan untuk satu rangka.

d. Harga bahan untuk membuat satu kubah adalah sebagai berikut:

- Pelat polikarbonat sebagai bahan utama: Rp150 per cm$^2$.
- Bahan pelindung UV: Rp100 per cm$^2$.
- Kawat rangka pelindung: Rp250 per cm.

Luas pelat yang dibutuhkan sama dengan luas permukaan kubah. Tentukan biaya bahan untuk membuat satu kubah lengkap dengan rangkanya.

## Hint

The dome is a spherical cap, which simplifies the surface integral because $\sqrt{1+(y')^2} = \dfrac{10}{y}$. The frame is four copies of the profile arc length plus the circumference of the rim at $x = 5$.

## Solution

With $y = \sqrt{100-x^2}$ and $y' = -\dfrac{x}{\sqrt{100-x^2}}$ on $[5, 10]$:

**a. Volume and the 650 cm$^3$ standard.**

$$V = \pi\int_5^{10}(100-x^2)\,dx = \pi\left[100x-\frac{x^3}{3}\right]_5^{10} = \pi\left(\frac{2000}{3}-\frac{1375}{3}\right) = \boxed{\frac{625\pi}{3}} \approx 654.4985 \text{ cm}^3.$$

The tolerance is $650 \pm 1\%$, that is $[643.5, 656.5]$ cm$^3$. Since $654.4985$ lies in that interval, the dome meets the standard.

**b. Surface area.**

On the profile, $1+(y')^2 = 1+\dfrac{x^2}{100-x^2} = \dfrac{100}{100-x^2}$, so $\sqrt{1+(y')^2} = \dfrac{10}{\sqrt{100-x^2}}$ and

$$S = 2\pi\int_5^{10}\sqrt{100-x^2}\cdot\frac{10}{\sqrt{100-x^2}}\,dx = 20\pi\int_5^{10}dx = \boxed{100\pi} \approx 314.1593 \text{ cm}^2.$$

**c. Total wire length.**

$$\text{Arc length} = \int_5^{10}\frac{10}{\sqrt{100-x^2}}\,dx = 10\left[\arcsin\frac{x}{10}\right]_5^{10} = 10\left(\frac{\pi}{2}-\frac{\pi}{6}\right) = \frac{10\pi}{3} \approx 10.4720.$$

Four curved wires need $\dfrac{40\pi}{3} \approx 41.8879$ cm. The rim circle at $x = 5$ has radius $\sqrt{75} = 5\sqrt{3}$, so its circumference is $10\pi\sqrt{3} \approx 54.4140$ cm. The total is

$$\boxed{\frac{40\pi}{3}+10\pi\sqrt{3}} \approx 96.3019 \text{ cm}.$$

**d. Material cost.**

| Item | Quantity | Unit price | Cost |
| --- | --- | --- | --- |
| Polycarbonate plate | $314.1593$ cm$^2$ | Rp150 | Rp47,123.89 |
| UV protective layer | $314.1593$ cm$^2$ | Rp100 | Rp31,415.93 |
| Protective frame wire | $96.3019$ cm | Rp250 | Rp24,075.47 |

$$\text{Total} = \boxed{25000\pi+250\left(\frac{40\pi}{3}+10\pi\sqrt{3}\right)} \approx \text{Rp}102,615.29.$$

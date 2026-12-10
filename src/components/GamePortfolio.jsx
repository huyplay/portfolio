import React from "react";
import { motion } from "framer-motion";

import battleImage from "../assets/kora-war-battle.jpg";
import deckImage from "../assets/kora-war-deck.jpg";
import { github } from "../assets";
import { styles } from "../styles";
import { koraWar } from "../constants/games";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";

const koraFacts = [
  {
    label: "Nhịp trận mục tiêu",
    value: "2–3 phút",
    accent: "blue-text-gradient",
  },
  {
    label: "Mô phỏng tất định",
    value: "20 Hz",
    accent: "green-text-gradient",
  },
  {
    label: "Kiểm thử tự động",
    value: "2.150+",
    accent: "pink-text-gradient",
  },
];

const koraTags = [
  { name: "godot-4", color: "blue-text-gradient" },
  { name: "typescript", color: "green-text-gradient" },
  { name: "20hz-sim", color: "pink-text-gradient" },
  { name: "forward-mobile", color: "orange-text-gradient" },
];

const coreLoop = [
  { title: "Soạn bộ bài", detail: "Chọn 14 lá và chuẩn bị tay mở đầu." },
  { title: "Đấu 3 làn", detail: "Chi mana, chọn làn và căn thời điểm gộp sao." },
  { title: "Xem kết quả", detail: "Đọc DPS, nhận thưởng và xem lại trận." },
  { title: "Chỉnh chiến thuật", detail: "Đổi bài hoặc vào trận tiếp theo." },
];

export function GamePortfolio() {
  return (
    <>
      <motion.section
        id='kora-war'
        aria-labelledby='kora-war-title'
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <motion.div variants={textVariant()} className='max-w-3xl'>
            <p className={styles.sectionSubText}>Dự án cá nhân · Từ 10/2026</p>
            <h2 id='kora-war-title' className={styles.sectionHeadText}>
              Kora War.
            </h2>
            <p className='mt-4 text-secondary text-[17px] leading-[30px]'>
              Game thẻ bài chiến thuật thời gian thực. Người chơi chọn cách chia
              quân qua ba làn, canh mana và gộp tướng trong trận để phá lõi của
              đối phương.
            </p>
          </motion.div>

          <motion.div variants={fadeIn("up", "spring", 0.15, 0.75)}>
            <a
              href={koraWar.repository}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-tertiary border border-white/15 hover:border-[#915EFF] hover:bg-[#915EFF]/20 text-white text-[15px] font-semibold shadow-card transition-colors'
            >
              <img
                src={github}
                alt=''
                className='w-5 h-5 object-contain'
                aria-hidden='true'
              />
              GitHub <span aria-hidden='true'>↗</span>
            </a>
          </motion.div>
        </div>

        <motion.dl
          variants={fadeIn("up", "spring", 0.15, 0.75)}
          className='mt-10 grid grid-cols-1 xs:grid-cols-3 gap-4'
        >
          {koraFacts.map(({ label, value, accent }) => (
            <div
              key={label}
              className='bg-black-100 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col-reverse gap-1'
            >
              <dt className='text-secondary text-[13px] sm:text-[14px] font-medium'>
                {label}
              </dt>
              <dd
                className={`text-[26px] sm:text-[34px] font-black leading-tight ${accent}`}
              >
                {value}
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className='mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start'>
          <motion.figure
            id='gameplay'
            variants={fadeIn("up", "spring", 0.2, 0.75)}
            className='lg:col-span-7 bg-tertiary rounded-2xl overflow-hidden border border-white/10 shadow-card'
          >
            <video
              controls
              playsInline
              preload='none'
              poster={battleImage}
              width='960'
              height='540'
              aria-label='Video gameplay Kora War'
              className='w-full aspect-video object-cover bg-black-200 block'
            >
              <source src={koraWar.demo} type='video/mp4' />
            </video>
            <figcaption className='px-5 py-4 bg-black-100/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[14px]'>
              <span className='text-secondary font-medium'>
                Demo gameplay Kora War
              </span>
              <a
                href={koraWar.demo}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 min-h-[36px] text-[#915EFF] hover:text-white font-semibold transition-colors'
              >
                Mở MP4 <span aria-hidden='true'>↗</span>
              </a>
            </figcaption>
          </motion.figure>

          <motion.article
            id='game-builder'
            variants={fadeIn("up", "spring", 0.3, 0.75)}
            className='lg:col-span-5 green-pink-gradient p-[1px] rounded-2xl shadow-card'
          >
            <div className='bg-tertiary rounded-2xl p-6 sm:p-7'>
              <p className='text-[#915EFF] text-[13px] font-bold uppercase tracking-wider'>
                Game Builder
              </p>
              <h3 className='mt-2 text-white text-[24px] font-bold'>
                Kỹ thuật triển khai
              </h3>
              <ul className='mt-5 space-y-3.5 text-secondary text-[14px] sm:text-[15px] leading-[24px] list-disc pl-5 marker:text-[#915EFF]'>
                <li>
                  <strong className='text-white font-semibold'>
                    Đồng nhất mô phỏng.
                  </strong>{" "}
                  Godot/GDScript và bản Three.js/TypeScript chạy cùng luật ở 20
                  Hz. Server quyết định trạng thái trận PvP 1v1.
                </li>
                <li>
                  <strong className='text-white font-semibold'>
                    Vận hành cân bằng.
                  </strong>{" "}
                  Content Studio lưu nháp, phát hành hoặc khôi phục cấu hình.
                  Trận đang chạy giữ bản cấu hình đã chốt.
                </li>
                <li>
                  <strong className='text-white font-semibold'>
                    Đồ họa mobile.
                  </strong>{" "}
                  Godot Forward Mobile, 25 shader thủ tục và HUD hỗ trợ kéo thả
                  thẻ.
                </li>
              </ul>

              <div className='mt-5 flex flex-wrap gap-2'>
                {koraTags.map((tag) => (
                  <span
                    key={tag.name}
                    className={`text-[13px] font-medium ${tag.color}`}
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>

              <div className='mt-6 pt-4 border-t border-white/10'>
                <a
                  href={koraWar.architecture}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 min-h-[44px] text-[#915EFF] hover:text-white text-[14px] font-semibold transition-colors'
                >
                  Tài liệu kiến trúc <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </motion.section>

      <motion.section
        id='game-product'
        aria-labelledby='game-product-title'
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <motion.div variants={textVariant()} className='max-w-3xl'>
            <p className={styles.sectionSubText}>Game Product · Kora War</p>
            <h2 id='game-product-title' className={styles.sectionHeadText}>
              Thiết kế vòng lặp chơi.
            </h2>
            <p className='mt-4 text-secondary text-[17px] leading-[30px]'>
              Người chơi phải quyết định dùng mana để giữ làn ngay hay giữ thẻ
              để gộp tướng mạnh hơn ở nhịp sau.
            </p>
          </motion.div>

          <motion.div variants={fadeIn("up", "spring", 0.15, 0.75)}>
            <a
              href={koraWar.design}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-tertiary border border-white/15 hover:border-[#915EFF] hover:bg-[#915EFF]/20 text-white text-[15px] font-semibold shadow-card transition-colors'
            >
              Tài liệu thiết kế <span aria-hidden='true'>↗</span>
            </a>
          </motion.div>
        </div>

        <ol className='mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
          {coreLoop.map(({ title, detail }, index) => (
            <motion.li
              key={title}
              variants={fadeIn("up", "spring", index * 0.15, 0.7)}
              className='bg-black-100 border border-white/10 rounded-2xl p-6 flex flex-col'
            >
              <span className='inline-block w-fit text-[13px] font-bold px-3 py-1 rounded-full bg-tertiary text-[#915EFF]'>
                0{index + 1}
              </span>
              <h3 className='mt-4 text-white text-[18px] font-bold'>{title}</h3>
              <p className='mt-2 text-secondary text-[14px] leading-[22px]'>
                {detail}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className='mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start'>
          <motion.figure
            variants={fadeIn("up", "spring", 0.2, 0.75)}
            className='lg:col-span-7 bg-tertiary rounded-2xl overflow-hidden border border-white/10 shadow-card'
          >
            <img
              src={deckImage}
              alt='Màn hình thiết lập bộ bài 14 lá của Kora War'
              width='960'
              height='540'
              loading='lazy'
              className='w-full aspect-video object-cover block'
            />
            <figcaption className='px-5 py-4 bg-black-100/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[14px]'>
              <span className='text-secondary font-medium'>
                Bộ bài &amp; Lò rèn
              </span>
              <a
                href={koraWar.attribution}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 min-h-[36px] text-[#915EFF] hover:text-white font-semibold transition-colors'
              >
                Nguồn tài nguyên <span aria-hidden='true'>↗</span>
              </a>
            </figcaption>
          </motion.figure>

          <motion.article
            variants={fadeIn("up", "spring", 0.3, 0.75)}
            className='lg:col-span-5 bg-black-100 border border-white/10 rounded-2xl p-6 sm:p-7 shadow-card'
          >
            <h3 className='text-white text-[24px] font-bold'>
              Nhịp trận và economy
            </h3>
            <ul className='mt-5 space-y-3.5 text-secondary text-[14px] sm:text-[15px] leading-[24px] list-disc pl-5 marker:text-[#915EFF]'>
              <li>
                <strong className='text-white font-semibold'>Nhịp trận.</strong>{" "}
                Mana hồi nhanh hơn theo giai đoạn để tăng số quyết định vào cuối
                trận.
              </li>
              <li>
                <strong className='text-white font-semibold'>
                  Tiến trình sưu tập.
                </strong>{" "}
                Phần thưởng giúp mở rộng bộ sưu tập. Chỉ số PvP được chuẩn hóa,
                còn sức mạnh trong trận đến từ bố trí và gộp sao.
              </li>
              <li>
                <strong className='text-white font-semibold'>
                  Playtest đề xuất.
                </strong>{" "}
                Thử hai mốc tăng tốc mana. So sánh thời lượng trận, tỷ lệ bỏ
                trận trước phút 2 và tỷ lệ bấm đấu lại sau khi xem kết quả.
              </li>
            </ul>

            <div className='mt-6 pt-4 border-t border-white/10'>
              <a
                href={koraWar.balance}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 min-h-[44px] text-[#915EFF] hover:text-white text-[14px] font-semibold transition-colors'
              >
                Cấu hình cân bằng <span aria-hidden='true'>↗</span>
              </a>
            </div>
          </motion.article>
        </div>
      </motion.section>

      <motion.section
        id='cuong-vuc'
        aria-labelledby='cuong-vuc-title'
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <motion.div
          variants={fadeIn("up", "spring", 0.15, 0.75)}
          className='green-pink-gradient p-[1px] rounded-[20px] shadow-card'
        >
          <article className='bg-black-100 rounded-[20px] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-8 md:gap-12'>
            <div>
              <p className={styles.sectionSubText}>Dự án nhóm · Từ 09/2026</p>
              <h2
                id='cuong-vuc-title'
                className={`${styles.sectionHeadText} mt-1`}
              >
                Cương Vực.
              </h2>
              <p className='mt-4 text-secondary text-[16px] sm:text-[17px] leading-[28px] max-w-2xl'>
                Mình phụ trách kỹ thuật cho nền tảng khám phá di sản Việt Nam,
                xây dựng minigame lịch sử 2D, bản đồ tương tác và hành trình
                theo checkpoint cho khách tham quan.
              </p>
              <div className='mt-6'>
                <a
                  href='https://cuongvuc.zill.vn'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-tertiary border border-white/15 hover:border-[#915EFF] hover:bg-[#915EFF]/20 text-white text-[15px] font-semibold transition-colors'
                >
                  Xem dự án Cương Vực <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </div>

            <div className='bg-tertiary rounded-2xl px-7 py-6 border border-[#915EFF]/30 text-left md:text-right min-w-[220px]'>
              <p className='text-[12px] uppercase tracking-wider text-secondary font-semibold'>
                Thành tích
              </p>
              <strong className='block mt-1 text-[42px] sm:text-[50px] font-black orange-text-gradient leading-none'>
                Top 6
              </strong>
              <span className='block mt-2 text-white-100 text-[14px] font-medium'>
                Bán kết miền Bắc · VSIC 2026
              </span>
            </div>
          </article>
        </motion.div>
      </motion.section>
    </>
  );
}

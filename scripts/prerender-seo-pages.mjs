import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputDir = 'dist';
const base = 'https://image-upscaler-74z.pages.dev';

const pages = [
  {
    path: '/ai-image-upscaler/',
    title: 'AI Image Upscaler Online Free | Real-ESRGAN',
    description: 'Upscale photos and graphics online with a free browser-based AI image upscaler. Choose 2x, 4x or 8x enlargement with private processing.',
    heading: 'AI Image Upscaler Online',
    intro: 'Enlarge low-resolution photos, illustrations and graphics with AI-assisted image super-resolution. Choose an enlargement level and process your image directly in your browser.',
    sections: [
      ['How AI image upscaling works', 'An image upscaler increases pixel dimensions. A trained super-resolution model estimates visual details while creating a larger image. Results depend on the source file, subject and amount of blur; AI cannot guarantee recovery of details missing from the original.'],
      ['Upscale images privately in your browser', 'The upscaling process runs locally in your browser, so your selected image is not sent to a server for enhancement. Your browser still needs an internet connection to load the website and model files.'],
      ['Choose 2x, 4x or 8x enlargement', 'Use 2x for a moderate increase, 4x when you need a larger result, or 8x for substantial enlargement. Higher output dimensions require more device memory and processing time.']
    ],
    faqs: [
      ['Is this AI image upscaler free?', 'The online image upscaler can be used without an account or payment to process images.'],
      ['Are my photos uploaded?', 'Image enhancement runs locally in your browser. The selected image is not uploaded to a server for the upscaling process.'],
      ['Which formats are supported?', 'The tool supports JPG, JPEG, PNG, WebP and BMP image files.']
    ]
  },
  {
    path: '/enlarge-image-2x/',
    title: 'Enlarge Image 2x Online Free | Double Image Size',
    description: 'Double an image’s width and height with a free online 2x image enlarger. Enhance photos in your browser and download the larger result.',
    heading: 'Enlarge an Image 2x Online',
    intro: 'Make an image twice as wide and twice as tall while using AI-assisted enhancement to improve the appearance of the enlarged result.',
    sections: [
      ['What does 2x image enlargement mean?', 'A 2x enlargement doubles both width and height in pixels. For example, an 800 × 600 image becomes 1600 × 1200. The total pixel count becomes four times larger.'],
      ['When should you choose 2x?', 'Choose 2x when you need a moderate increase for sharing, presentations, product images or everyday photo use. It is a sensible first option when you want a larger image without an extremely large output.'],
      ['Tips for a cleaner enlarged image', 'Start with the best original file available, avoid enlarging an already enlarged copy, and inspect fine details at full size. Results vary with image quality and subject matter.']
    ],
    faqs: [
      ['Does 2x double the width and height?', 'Yes. Both dimensions are multiplied by two, resulting in four times as many pixels overall.'],
      ['Will 2x fix a very blurry photo?', 'It may improve the appearance, but cannot reliably recreate details missing from the original image.'],
      ['Can I use the 2x tool in a browser?', 'Yes. Open the image upscaler, select 2x and process your image.']
    ]
  },
  {
    path: '/enlarge-image-4x/',
    title: 'Enlarge Image 4x Online Free | AI Photo Upscaler',
    description: 'Enlarge an image four times in width and height with a free online 4x AI image upscaler. Process photos in your browser.',
    heading: 'Enlarge an Image 4x Online',
    intro: 'Create a substantially larger version of a photo or graphic. 4x enlargement multiplies both image dimensions by four using AI-assisted super-resolution.',
    sections: [
      ['What happens when you enlarge an image 4x?', 'A 4x enlargement multiplies original width and height by four. An 800 × 600 image becomes 3200 × 2400, containing sixteen times the original number of pixels.'],
      ['When is 4x enlargement useful?', '4x can help when a small source image needs to be displayed larger in a digital layout, presentation or project. Check the final image at its intended display size.'],
      ['Prepare your image before upscaling', 'Use the original, least-compressed image you have. If your device struggles with a large output, try 2x. Enhancement quality depends on the source.']
    ],
    faqs: [
      ['Does 4x make sixteen times as many pixels?', 'Yes. Width and height each become four times larger, so total pixel count is sixteen times the original.'],
      ['Does 4x guarantee more real detail?', 'No. AI estimates details to create a larger image, but cannot guarantee recovery of information absent from the source.'],
      ['Can I upscale JPG and PNG files?', 'Yes. JPG, JPEG, PNG, WebP and BMP are supported.']
    ]
  },
  {
    path: '/photo-resolution-enhancer/',
    title: 'Photo Resolution Enhancer Online | Improve Image Size',
    description: 'Improve the size and appearance of low-resolution photos with an online AI photo resolution enhancer. Choose 2x, 4x or 8x.',
    heading: 'Photo Resolution Enhancer',
    intro: 'Increase the pixel dimensions of a low-resolution photo with browser-based AI super-resolution. Select an enlargement level that suits your image and device.',
    sections: [
      ['What is photo resolution?', 'Image resolution describes the number of pixels in a digital picture, usually expressed as width × height. Increasing pixel dimensions creates a larger image, but does not automatically restore every detail lost through blur or compression.'],
      ['How an AI resolution enhancer can help', 'A super-resolution model analyses image patterns and estimates details as it creates a larger version. This can improve the appearance of some photos and graphics, although results differ from one image to another.'],
      ['Select an appropriate enlargement level', 'Choose 2x for a modest increase, 4x for a larger output, or 8x when you need much greater dimensions and your device has enough memory. Compare the output with the original.']
    ],
    faqs: [
      ['Can I increase photo resolution online?', 'Yes. Select a photo in the online upscaler, choose an enlargement level and process it in your browser.'],
      ['Will increasing resolution remove blur?', 'It may improve perceived detail in some images, but cannot reliably restore details that were never captured.'],
      ['Is my photo private during enhancement?', 'The upscaling process runs locally in your browser and does not send the selected image to a server for enhancement.']
    ]
  },
  {
    path: '/about-graphics-expert/',
    title: 'About Graphics Expert | Creator of the Free AI Image Upscaler',
    description: 'Meet Graphics Expert, a graphic designer who created this free browser-based AI image upscaler for designers, photographers and creators.',
    heading: 'About Graphics Expert',
    intro: 'Graphics Expert is the creator of this browser-based AI image upscaler. The tool was developed to make image enlargement easier for designers, photographers, students and everyday creators.',
    sections: [
      ['Why this tool was created', 'Low-resolution images can limit creative projects. This tool brings AI-assisted image enlargement into a browser workflow without requiring desktop image-editing software.'],
      ['How the tool works', 'The upscaler uses Real-ESRGAN super-resolution models to create larger images at 2x, 4x or 8x. Results depend on the original image and the available processing resources on your device.'],
      ['Privacy approach', 'Image enhancement is performed locally in the browser. The selected image is not sent to a server for the upscaling process.']
    ],
    faqs: [
      ['Who created Image Upscaler?', 'The tool was created and is maintained by Graphics Expert.'],
      ['Who can use the tool?', 'It is intended for designers, photographers, students, small businesses and anyone who needs a larger image.']
    ]
  },
  {
    path: '/privacy-policy/',
    title: 'Privacy Policy | Image Upscaler by Graphics Expert',
    description: 'Read the Image Upscaler privacy policy, including browser-based image processing, analytics, advertising cookies and privacy choices.',
    heading: 'Privacy Policy',
    intro: 'This policy explains how Image Upscaler by Graphics Expert handles information when you visit and use the browser-based image enhancement tool.',
    sections: [
      ['Image processing', 'The image selected for upscaling is processed locally in your browser and is not sent to our server for enhancement. The website and AI model files still need to load over the internet.'],
      ['Advertising and analytics', 'Advertising and analytics providers may process technical and usage information, and may use cookies or similar technologies according to their own policies and settings.'],
      ['Your choices', 'You can manage or delete cookies through your browser settings and manage Google personalized advertising through Google Ads Settings.']
    ],
    faqs: [
      ['Are uploaded images stored?', 'The selected image is not sent to or stored on our server for the upscaling process.'],
      ['Does the website use advertising cookies?', 'Advertising partners may use cookies or similar technologies as described in this policy.']
    ]
  },
  {
    path: '/upscale-image-for-print/',
    title: 'Upscale Images for Print | Prepare Photos for Printing',
    description: 'Learn how to enlarge images for printing, choose suitable pixel dimensions and understand print resolution before sending photos to a printer.',
    heading: 'How to Upscale Images for Printing',
    intro: 'Prepare a larger image for a printed project by checking its pixel dimensions, intended print size and image quality. AI upscaling can help when your source file is small, but the final result should always be reviewed before printing.',
    sections: [
      ['Start with the intended print size', 'Decide how large the image will appear on paper before enlarging it. A photo for a small print needs fewer pixels than artwork intended for a large poster. Ask your print provider for its preferred file dimensions and resolution.'],
      ['Understand pixels and print resolution', 'Pixel dimensions describe the actual width and height of a digital image. Print resolution, often expressed as pixels per inch (PPI), describes how densely those pixels are placed on paper. A larger pixel count can support a larger print, but PPI alone does not create missing image detail.'],
      ['Choose an appropriate AI enlargement level', 'Use 2x for a modest increase and 4x when you need substantially more pixels. 8x creates very large files and can require more memory and processing time. Start with the lowest level that meets the print provider’s requirements.'],
      ['Review the file before sending it to print', 'Inspect faces, text, edges, gradients and fine details at full size. Keep the original image, avoid repeated upscaling, and export in the format requested by your print provider. AI enhancement cannot guarantee recovery of details absent from the original.']
    ],
    faqs: [
      ['What resolution do I need for printing?', 'The required pixel dimensions depend on the physical print size and viewing distance. Ask your print provider for its recommended dimensions and resolution for the specific job.'],
      ['Does 300 PPI always mean a high-quality print?', 'No. PPI describes pixel density at the chosen print size. The source image still needs enough real detail and a suitable pixel count.'],
      ['Can AI upscaling make a small image print-ready?', 'It can create a larger file and may improve perceived detail, but results vary. Always review a proof or test print before producing a large batch.'],
      ['Should I use 2x, 4x or 8x?', 'Choose the smallest enlargement that reaches the required pixel dimensions. Larger scales use more device memory and do not guarantee better detail.']
    ]
  },

];

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function setTag(html, regex, replacement) {
  return html.replace(regex, replacement);
}

function renderPage(page) {
  const canonical = base + page.path;
  const links = pages.filter((item) => item.path !== page.path)
    .map((item) => '<li><a href="' + item.path + '">' + escapeHtml(item.heading) + '</a></li>')
    .join('');
  const sections = page.sections.map(([heading, body]) =>
    '<section><h2>' + escapeHtml(heading) + '</h2><p>' + escapeHtml(body) + '</p></section>'
  ).join('');
  const faqs = page.faqs.map(([question, answer]) =>
    '<section><h2>' + escapeHtml(question) + '</h2><p>' + escapeHtml(answer) + '</p></section>'
  ).join('');

  return '<main id="seo-prerender" class="seo-prerender">' +
    '<header><a href="/">Image Upscaler by Graphics Expert</a></header>' +
    '<article><h1>' + escapeHtml(page.heading) + '</h1>' +
    '<p>' + escapeHtml(page.intro) + '</p>' +
    '<p><a href="/">Open the free AI image upscaler</a></p>' +
    sections +
    '<section><h2>Frequently asked questions</h2>' + faqs + '</section>' +
    '<nav aria-label="Related pages"><h2>Explore more</h2><ul>' + links + '</ul></nav>' +
    '</article></main>';
}

let template = await readFile(join(outputDir, 'index.html'), 'utf8');
for (const page of pages) {
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(page.title) + '</title>');
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/>/i, '<meta name="description" content="' + escapeHtml(page.description) + '" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/>/i, '<link rel="canonical" href="' + canonicalUrl(page) + '" />');
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/>/i, '<meta property="og:url" content="' + canonicalUrl(page) + '" />');
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/>/i, '<meta property="og:title" content="' + escapeHtml(page.title) + '" />');
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/>/i, '<meta property="og:description" content="' + escapeHtml(page.description) + '" />');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/>/i, '<meta name="twitter:title" content="' + escapeHtml(page.title) + '" />');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/>/i, '<meta name="twitter:description" content="' + escapeHtml(page.description) + '" />');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '<script type="application/ld+json">' + JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.heading,
      url: canonicalUrl(page),
      description: page.description
    }) + '</script>');
  html = html.replace(/<main id="seo-prerender"[\s\S]*?<\/main>/i, renderPage(page));

  const routeDir = join(outputDir, page.path.replace(/^\//, '').replace(/\/$/, ''));
  await mkdir(routeDir, { recursive: true });
  await writeFile(join(routeDir, 'index.html'), html);
  console.log('SEO prerendered:', page.path);
}

function canonicalUrl(page) {
  return base + page.path;
}

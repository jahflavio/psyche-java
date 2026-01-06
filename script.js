/* Alexandr Korotaev, feel free to reach out me here: lekzd@mail.ru */

RGBA(`

const float sqrt5 = sqrt(5.);
const float phi = (1. + sqrt5) / 2.; // Golden Ratio
const float psi = (1. - sqrt5) / 2.; // Conjugate

float fibonacciBinet(float n) {
  return (2.0 / sqrt5) * exp(n * log(phi)) * sin(n * log(phi));
}

vec2 grid(vec2 uv) {
  return floor(uv * 0.001) * 1000.;
}

float getPixel(vec2 uv, float x, float y) {   
   return step(0.1, fibonacciBinet(length(mod(uv + vec2(x, y), 0.3)) * 10000000.0));
}

//https://iquilezles.org/articles/palettes/
vec3 palette( float t ) {
    vec3 a = vec3(0.8, 0.5, 0.4);
    vec3 b = vec3(1.0, 1.0, 0.2);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.80, 0.90, 0.30);

    return a + b*cos( 6.28318*(c*t+d) );
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy*2.-1.;
  uv.y *= resolution.y/resolution.x;
  
  vec2 ruv = uv;
  
  float PI = 3.14159;
  float sectors = 16.;
  float halfSector = sectors * 0.5;
  
  float angle = atan(uv.y, uv.x);
  angle = abs(mod(angle, PI / halfSector) - PI / sectors); 
  uv = vec2(cos(angle), sin(angle)) * length(uv);
  
  float o = 0.001;
  
  float r0 = getPixel(uv, 0., 0.);
  float r1 = getPixel(uv, -o, -o);
  float r2 = getPixel(uv, 0., -o);
  float r3 = getPixel(uv, o, -o);
  float r4 = getPixel(uv, o, 0.0);
  float r5 = getPixel(uv, o, o);
  float r6 = getPixel(uv, 0.0, o);
  float r7 = getPixel(uv, -o, o);
  float r8 = getPixel(uv, -o, 0.0);
  
  float r = (r0 + r1 + r2 + r3 + r4 + r5 + r6 + r7 + r8) * 0.05;
  
  float c = sin(uv.x * 7.) + cos(uv.y * 13.);
  
  vec3 color = vec3(r) + palette(r + c + time * 0.1);

  gl_FragColor = vec4(color, 1.);
}

`)
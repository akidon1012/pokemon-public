const
  config = {
    dir : {
      dev: './develop/',
      dist: './html/',
    }
  }

var gulp = require( 'gulp' );
var plumber = require( 'gulp-plumber' );
var notify = require( 'gulp-notify' );
var sass = require('gulp-sass')(require('sass'));
var sourcemaps = require('gulp-sourcemaps');
var browserSync = require( 'browser-sync' );


var ejs = require( 'gulp-ejs' );
var rename = require( 'gulp-rename' );
var replace = require( 'gulp-replace' );



var clean = require('gulp-clean');

/***************************************************************************
* SASS
***************************************************************************/
function compileSass(sourceMap) {
  let stream = gulp.src([config.dir.dev + '**/*.scss'], { base: config.dir.dev })
    .pipe(plumber());
  if (sourceMap) stream = stream.pipe(sourcemaps.init());
  stream = stream.pipe(sass({ sourceMap, outputStyle: 'compressed' }).on('error', sass.logError));
  if (sourceMap) stream = stream.pipe(sourcemaps.write());
  return stream.pipe(gulp.dest(config.dir.dist));
}

gulp.task('sass', () => compileSass(true));
gulp.task('sass-production', () => compileSass(false));



/***************************************************************************
* EJS
***************************************************************************/


gulp.task( "ejs", done => {
  console.log(('gulp ejs start'));

  gulp.src([config.dir.dev+'**/*.{xhtml,ejs}', '!'+config.dir.dev+'**/_*.{xhtml,ejs}'])
    .pipe( plumber({ errorHandler: notify.onError( 'Error: <%= error.message %>' ) }) )
    .pipe(
      ejs()
    )
    .pipe( replace(/\r\n\r\n/g, '\r\n') )
    .pipe( replace(/\r\n<!DOCTYPE HTML>/g, '<!DOCTYPE HTML>') )
    .pipe( rename({ extname: ".html" }) )
    .pipe( gulp.dest( config.dir.dist ) )
    done();
  console.log(('gulp ejs end'));
});


/***************************************************************************
* 無処理ファイルをコピー
***************************************************************************/
const publishedJson = [
  'type_defense.json',
  'pokemon_list.json',
  'moves_master_localized.json',
  'pokemon_go_meta.json',
  'pokemon_go_meta_override.json'
].map(file => config.dir.dev + 'data/' + file);

gulp.task('copy-data', function () {
  return gulp.src(publishedJson, { base: config.dir.dev, encoding: false })
    .pipe(gulp.dest(config.dir.dist));
});

gulp.task('copy', function () {
  return gulp
    .src( [
    config.dir.dev+'**/*.*',
    config.dir.dev+'.htaccess',
    '!'+config.dir.dev+'htaccess.txt',
    '!'+config.dir.dev+'/**/*.{ejs,xhtml,scss}',
    '!'+config.dir.dev+'data/**/*.json',
    '!'+config.dir.dev+'data/raw/**'
    ], { encoding: false } )
    .pipe( gulp.dest( config.dir.dist ) );
});

// ファイルを削除
gulp.task( 'clean', function(done) {
  gulp.src('html/', {read: false}).pipe(clean());
  done();
});

/***************************************************************************
* ローカルサーバー
***************************************************************************/
gulp.task('build-server', function (done) {
  browserSync.init({
      server: {
          baseDir: "./html/"
      }
  });
  done();
  console.log('Server was launched');
});

exports.compile = gulp.series(
  gulp.parallel('copy', 'copy-data'), 'sass-production', 'ejs'
);


gulp.task('watch', function(done) {
  gulp.watch([config.dir.dev + '**/*.{png,jpg,jpeg,gif,svg,webp,avif,ico,js,json}', '!'+config.dir.dev+'data/**/*.json', '!'+config.dir.dev+'data/raw/**'], gulp.task('copy'));
  gulp.watch(publishedJson, gulp.task('copy-data'));
  gulp.watch(config.dir.dev + '**/*.scss', gulp.task('sass'));
  gulp.watch([config.dir.dev+'**/*.{xhtml,ejs}', '!'+config.dir.dev+'**/_*.{xhtml,ejs}'], gulp.task('ejs'));
  gulp.watch([config.dir.dev+'**/common/*.{xhtml,ejs}'], gulp.task('ejs'));
  done();
  console.log(('gulp watch started'));
});

// タスクの実行
gulp.task('default', gulp.series('build-server', 'watch', function(done){
  done();
  console.log('Default all task done!');
}));

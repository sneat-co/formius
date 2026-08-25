module.exports = {
  hooks: {
    readPackage(pkg) {
      if (
        pkg.peerDependencies &&
        Object.prototype.hasOwnProperty.call(pkg.peerDependencies, 'zone.js')
      ) {
        console.error('[pnpmfile] stripping zone.js peer from', pkg.name, pkg.version);
        delete pkg.peerDependencies['zone.js'];
      }
      if (
        pkg.peerDependenciesMeta &&
        Object.prototype.hasOwnProperty.call(pkg.peerDependenciesMeta, 'zone.js')
      ) {
        delete pkg.peerDependenciesMeta['zone.js'];
      }
      return pkg;
    },
  },
};

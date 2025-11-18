pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps {
        echo 'Checking out source code from Git...'
        checkout scm
      }
    }

    stage('Install dependencies') {
      steps {
        echo 'Running npm install...'
        sh 'npm install'
      }
    }

    stage('Build') {
      steps {
        echo 'Building React app...'
        sh 'npm run build'
      }
    }
  }

  post {
    success {
      echo 'Build successful! Archiving build folder...'
      archiveArtifacts artifacts: 'build/**', fingerprint: true
    }
    failure {
      echo 'Build failed.'
    }
  }
}

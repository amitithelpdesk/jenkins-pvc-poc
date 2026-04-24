pipeline {
  agent {
    kubernetes {
      inheritFrom 'cloud-runner'
      yaml '''
apiVersion: v1
kind: Pod
spec:
  containers:
    - name: node
      image: node:18
      command: ['cat']
      tty: true
      volumeMounts:
        - mountPath: /cache
          name: cache-volume
  volumes:
    - name: cache-volume
      persistentVolumeClaim:
        claimName: jenkins-cache-pvc
'''
    }
  }

  stages {
    stage('Cache Test') {
      steps {
        container('node') {
          sh '''
            mkdir -p /cache/npm
            npm config set cache /cache/npm
            time npm install express
          '''
        }
      }
    }
  }
}
